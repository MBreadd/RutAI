"""Orquestación del flujo de auditoría multi-agente.

Pipeline:  pre-filtro determinista → Clasificador (Groq) → Auditor (Gemini)
           → Verificador cross-model (Groq) → Reconciliación determinista → JSON.
"""
from app.services import kb, llm

MAX_TEXT = 30000  # caracteres de evidencia que pasamos al modelo (Llama 128k / Gemini >1M dan de sobra)

NIVEL_ETIQUETAS = {
    0: "No Logrado",
    1: "Nivel 1 - Existe e implementado",
    2: "Nivel 2 - Se mide y monitorea",
    3: "Nivel 3 - Se mejora con base en resultados",
}


# --- 1) Pre-filtro determinista (sin LLM, explicable) ------------------------
def keyword_prefilter(text: str) -> list[dict]:
    low = text.lower()
    scored = []
    for std in kb.list_standards():
        matched = [kw for kw in std["palabras_clave"] if kw.lower() in low]
        scored.append({"codigo": std["codigo"], "score": len(matched), "matched": matched})
    scored.sort(key=lambda s: s["score"], reverse=True)
    return scored


# --- 2) Clasificador (Groq) --------------------------------------------------
CLASSIFIER_SYS = (
    "Eres un clasificador experto del modelo de acreditación SINEACE EESP (Dimensión I). "
    "Decides a qué estándar corresponde un documento de evidencia. "
    "Usa EXCLUSIVAMENTE los estándares provistos; NUNCA inventes un código. "
    "Si la evidencia no corresponde a ningún estándar de la Dimensión I, responde corresponde=false. "
    'Responde SOLO con JSON: {"corresponde": bool, "estandar_codigo": str|null, '
    '"confianza": number (0..1), "razon": str}.'
)


def classify(text: str, prefilter: list[dict]) -> dict:
    catalogo = "\n".join(
        f'- {s["codigo"]}: {s["enunciado"]} (claves: {", ".join(s["palabras_clave"])})'
        for s in kb.list_standards()
    )
    pistas = ", ".join(f'{p["codigo"]}({p["score"]})' for p in prefilter[:3] if p["score"] > 0) or "ninguna"
    user = (
        f"ESTÁNDARES DISPONIBLES (Dimensión I):\n{catalogo}\n\n"
        f"PISTAS del pre-filtro por palabras clave (orientativas, NO decisivas): {pistas}\n\n"
        f'DOCUMENTO DE EVIDENCIA:\n"""\n{text[:MAX_TEXT]}\n"""\n\n'
        "Clasifica a qué estándar corresponde y responde en JSON."
    )
    return llm.complete_json("groq", CLASSIFIER_SYS, user)


# --- 3) Auditor (Gemini) -----------------------------------------------------
AUDITOR_SYS = (
    "Eres un auditor de acreditación SINEACE EESP. Lo que evalúas es EL ESTÁNDAR; "
    "los 'aspectos a considerar' son guías, no una checklist literal. "
    "Asigna el nivel según la RÚBRICA acumulativa (No Logrado=0, Nivel 1, 2, 3): "
    "para alcanzar un nivel hay que cumplir el anterior. Cita evidencia concreta del documento; "
    "no inventes. Responde SOLO con JSON."
)


def audit_standard(text: str, codigo: str) -> dict:
    user = (
        f"{kb.get_rubric()}\n\n"
        f"ESTÁNDAR A EVALUAR:\n{kb.get_standard_section(codigo)}\n\n"
        f'DOCUMENTO DE EVIDENCIA:\n"""\n{text[:MAX_TEXT]}\n"""\n\n'
        "Devuelve JSON con este esquema:\n"
        '{"nivel_logro": 0-3, "justificacion": str, '
        '"aspectos_sustentados": [str], "aspectos_no_sustentados": [str], '
        '"alertas": [str], "sugerencias_mejora": [str]}'
    )
    try:
        return llm.complete_json("gemini", AUDITOR_SYS, user)
    except Exception:
        # Gemini no disponible → degradamos a Groq para no romper la demo en vivo
        out = llm.complete_json("groq", AUDITOR_SYS, user)
        out["_fallback"] = "groq"
        return out


# --- 4) Verificador cross-model (Groq) ---------------------------------------
VERIFIER_SYS = (
    "Eres un verificador INDEPENDIENTE y escéptico de auditorías SINEACE EESP. "
    "Te dan un veredicto de nivel y la evidencia; reevalúa el nivel por tu cuenta con la rúbrica. "
    "Sé conservador: ante la duda, baja el nivel. "
    'Responde SOLO con JSON: {"nivel_verificado": 0-3, "de_acuerdo": bool, "observacion": str}.'
)


def verify(text: str, codigo: str, veredicto: dict) -> dict:
    user = (
        f"{kb.get_rubric()}\n\n"
        f"ESTÁNDAR:\n{kb.get_standard_section(codigo)}\n\n"
        f"VEREDICTO DEL AUDITOR: nivel {veredicto.get('nivel_logro')} — "
        f"{veredicto.get('justificacion', '')}\n\n"
        f'DOCUMENTO:\n"""\n{text[:MAX_TEXT]}\n"""\n\n'
        "¿La evidencia sustenta REALMENTE ese nivel? Reevalúa de forma independiente y responde en JSON."
    )
    return llm.complete_json("groq", VERIFIER_SYS, user)


# --- 5) Reconciliación determinista ------------------------------------------
def reconcile(nivel_auditor: int, nivel_verificador: int) -> dict:
    diff = abs(nivel_auditor - nivel_verificador)
    if diff == 0:
        return {"nivel": nivel_auditor, "confianza": 0.9, "diff": diff}
    if diff == 1:
        # criterio conservador: ante discrepancia, el nivel menor
        return {"nivel": min(nivel_auditor, nivel_verificador), "confianza": 0.6, "diff": diff}
    return {"nivel": min(nivel_auditor, nivel_verificador), "confianza": 0.3, "diff": diff}


def _as_int(value, default: int = 0) -> int:
    try:
        return int(value)
    except (TypeError, ValueError):
        return default


# --- Orquestador -------------------------------------------------------------
def run_audit(text: str) -> dict:
    if not text or len(text.strip()) < 30:
        return {
            "corresponde_dimension_I": False,
            "estandar_codigo": None,
            "confianza": 0.0,
            "justificacion": "El documento no tiene texto suficiente para auditar (¿PDF escaneado sin OCR?).",
        }

    prefilter = keyword_prefilter(text)
    cls = classify(text, prefilter)

    if not cls.get("corresponde") or not cls.get("estandar_codigo"):
        return {
            "corresponde_dimension_I": False,
            "estandar_codigo": None,
            "confianza": float(cls.get("confianza", 0.0) or 0.0),
            "justificacion": cls.get("razon", "No corresponde a ningún estándar de la Dimensión I."),
            "_meta": {"prefiltro_top": prefilter[:3]},
        }

    codigo = cls["estandar_codigo"]
    validos = {s["codigo"] for s in kb.list_standards()}
    if codigo not in validos:
        return {
            "corresponde_dimension_I": False,
            "estandar_codigo": None,
            "confianza": 0.0,
            "justificacion": f"El clasificador devolvió un código inexistente ('{codigo}'); se descarta.",
        }

    aud = audit_standard(text, codigo)
    nivel_aud = _as_int(aud.get("nivel_logro"))
    ver = verify(text, codigo, aud)
    nivel_ver = _as_int(ver.get("nivel_verificado"), nivel_aud)
    rec = reconcile(nivel_aud, nivel_ver)

    factor = next(s["factor"] for s in kb.list_standards() if s["codigo"] == codigo)

    alertas = list(aud.get("alertas", []) or [])
    if rec["nivel"] == 0:
        alertas.insert(0, "ALERTA CRÍTICA: estándar en 'No Logrado' → no procede la acreditación.")
    if rec["diff"] >= 2:
        alertas.append(
            f"Discrepancia alta entre auditor (N{nivel_aud}) y verificador (N{nivel_ver}): requiere revisión humana."
        )

    confianza = round(min(rec["confianza"], float(cls.get("confianza", 1.0) or 1.0)), 2)

    return {
        "corresponde_dimension_I": True,
        "estandar_codigo": codigo,
        "factor": factor,
        "nivel_logro": rec["nivel"],
        "nivel_etiqueta": NIVEL_ETIQUETAS.get(rec["nivel"], str(rec["nivel"])),
        "confianza": confianza,
        "justificacion": aud.get("justificacion", ""),
        "aspectos_sustentados": aud.get("aspectos_sustentados", []),
        "aspectos_no_sustentados": aud.get("aspectos_no_sustentados", []),
        "alertas": alertas,
        "sugerencias_mejora": aud.get("sugerencias_mejora", []),
        "_meta": {
            "clasificador": {"modelo": "groq", "confianza": cls.get("confianza"), "razon": cls.get("razon", "")},
            "auditor": {"modelo": aud.get("_fallback", "gemini"), "nivel": nivel_aud},
            "verificador": {
                "modelo": "groq",
                "nivel": nivel_ver,
                "de_acuerdo": ver.get("de_acuerdo"),
                "observacion": ver.get("observacion", ""),
            },
            "reconciliacion": rec,
            "prefiltro_top": prefilter[:3],
        },
    }
