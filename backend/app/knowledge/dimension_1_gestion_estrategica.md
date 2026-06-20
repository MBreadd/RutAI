---
title: Base de Conocimiento — RUT.AI
modelo: SINEACE EESP 2025
dimension: "I — Gestión Estratégica"
alcance: "Dimensión I (demo): 2 factores, 6 estándares (1.1.1–1.1.4, 1.2.1, 1.2.2)"
niveles: ["No Logrado", "Nivel 1", "Nivel 2", "Nivel 3"]
fuente: "Sineace (2025) — ISBN 978-612-4322-55-6"
---

# Base de Conocimiento — RUT.AI
## Dimensión I: Gestión Estratégica (modelo SINEACE EESP)

- **Alcance de esta BD:** solo Dimensión I – Gestión estratégica (para la demo).
- **Modelo:** Modelo de Acreditación Institucional para Escuelas de Educación Superior Pedagógica (EESP), SINEACE/CONEACES, noviembre 2025.
- **Estructura del modelo completo:** 4 dimensiones · 8 factores · 21 estándares obligatorios (+1 factor y 2 estándares complementarios). Esta BD cubre **2 factores y 6 estándares** de la Dimensión I.

---

## 1. Cómo usa esta BD el agente auditor

El agente recibe un documento de evidencia (PDF/Word/texto/texto+imagen) y debe ejecutar **tres tareas** usando **exclusivamente el contenido de esta BD** como verdad de referencia:

1. **Clasificar.** Determinar a qué estándar de la Dimensión I corresponde la evidencia (o concluir que no corresponde a ningún estándar de esta dimensión). Debe elegir solo entre los códigos listados aquí; **nunca inventar un código**.
2. **Auditar / asignar nivel de logro.** Contrastar el contenido del documento con los *aspectos a considerar* del estándar y con la **rúbrica de niveles** (sección 2) para asignar un nivel: *No Logrado, Nivel 1, Nivel 2 o Nivel 3*, con una **justificación** y un **nivel de confianza**.
3. **Generar alertas y sugerencias.** Indicar qué aspectos del estándar no quedan sustentados por el documento y qué haría falta para subir de nivel.

> **Regla de oro de la valoración:** lo que se evalúa es **el estándar**, no los *aspectos a considerar*. Los aspectos son guías que sitúan a la institución en la ruta de lo que el estándar requiere; **no** son una checklist de cumplimiento literal.

**Salida sugerida del agente (JSON):**

```json
{
  "corresponde_dimension_I": true,
  "estandar_codigo": "1.1.3",
  "factor": "1.1",
  "nivel_logro": 2,
  "nivel_etiqueta": "Nivel 2 - Se mide y monitorea",
  "confianza": 0.0,
  "justificacion": "…",
  "aspectos_sustentados": ["…"],
  "aspectos_no_sustentados": ["…"],
  "alertas": ["…"],
  "sugerencias_mejora": ["…"]
}
```

---

## 2. Rúbrica de niveles de logro (transversal a todos los estándares)

Esta rúbrica es el **corazón de la auditoría**. La progresión es **acumulativa**: para alcanzar un nivel hay que cumplir lo del nivel anterior.

| Nivel | Etiqueta UI | Qué demuestra la evidencia |
|-------|-------------|----------------------------|
| **No Logrado** | Nivel 0 | No existe evidencia objetiva suficiente de que se cumple el estándar. |
| **Nivel 1** | Existe e implementado | La institución **cumple el estándar**: ha implementado políticas, procesos y prácticas; tiene responsabilidades definidas, recursos asignados y procesos en funcionamiento. La evidencia está vinculada a la implementación o a resultados de acciones concretas. |
| **Nivel 2** | Se mide y monitorea | Además del Nivel 1, tiene un **mecanismo/sistema/estrategia de evaluación** que recoge información de forma sistemática para monitorear el cumplimiento y sus resultados; hace seguimiento regular e identifica fortalezas y oportunidades de mejora. *Evidencia típica:* indicadores y resultados, instrumentos de evaluación (encuestas, análisis de indicadores, revisiones documentales), reportes/informes de evaluación, identificación y socialización de mejoras. |
| **Nivel 3** | Se mejora con base en resultados | Además del Nivel 2, **implementa acciones de mejora** (correctivas y preventivas) a partir del análisis de resultados, asegura la sostenibilidad y busca la excelencia. *Evidencia típica:* acciones de mejora documentadas basadas en resultados, evaluación del efecto de esas acciones, y ajustes en planes/procedimientos/protocolos para incorporar las mejoras. |

**Heurística rápida para el agente:**
- ¿El documento **solo describe** una política/proceso/acción implementada? → **Nivel 1**.
- ¿Además presenta **indicadores, encuestas, reportes o análisis** de seguimiento del estándar? → **Nivel 2**.
- ¿Además muestra **acciones de mejora derivadas** de ese análisis y **ajustes** en los instrumentos? → **Nivel 3**.
- ¿**No hay evidencia objetiva** del cumplimiento? → **No Logrado**.

> **Contexto de acreditación (para calibrar la severidad):** el periodo mínimo de acreditación es de **4 años** y exige que **todos los estándares estén al menos en Nivel 1**; si alguno está en **No Logrado, no procede la acreditación**. Por eso una evidencia que deja un estándar en *No Logrado* es una **alerta crítica**.

---

## 3. Dimensión I: Gestión Estratégica

**Definición.** Capacidad institucional para planificar, ejecutar y evaluar acciones con una perspectiva integral, orientada a objetivos sostenibles y de mejora continua. Se basa en un **liderazgo sistémico** (decisiones colegiadas y distribuidas, con participación de diversos actores) y en una **cultura de evaluación permanente** para reflexionar sobre resultados y generar estrategias adaptativas. Abarca la gestión de recursos alineada con los perfiles de egreso, la implementación de sistemas de gestión de información para monitorear la calidad, y el fortalecimiento de una cultura de colaboración y clima institucional democrático, inclusivo e intercultural.

**Composición:**
- **Factor 1.1 – Liderazgo sistémico y participativo** → 4 estándares (1.1.1, 1.1.2, 1.1.3, 1.1.4)
- **Factor 1.2 – Cultura de colaboración y clima institucional saludable** → 2 estándares (1.2.1, 1.2.2)

---

## 4. Factor 1.1 — Liderazgo sistémico y participativo

**Descripción del factor.** Establece el marco operativo y estratégico que garantiza la mejora continua y la sostenibilidad institucional. Se sustenta en un liderazgo que fomenta la participación de la comunidad educativa y orienta la toma de decisiones en la evidencia, los resultados de la gestión y las lecciones aprendidas. Requiere optimizar los recursos hacia el logro de los perfiles de estudiantes y formadores, disponer de un sistema de información institucional que monitoree la calidad de los procesos, y articular una política de gobernanza educativa vinculada a la transformación digital con lineamientos de uso ético.

### Estándar 1.1.1

**Enunciado.** La toma de decisiones orientadas a la mejora y sostenibilidad de la gestión se basa en evidencias y lecciones aprendidas, y se realiza asumiendo un liderazgo sistémico y participativo.

**Aspectos a considerar (texto oficial):**
- Las decisiones estratégicas y operativas de la gestión institucional se fundamentan en el análisis de datos y resultados objetivos.
- Se tiene un proceso definido y en funcionamiento para capitalizar las experiencias pasadas y buenas prácticas, en la mejora de su gestión institucional.
- Demuestra que las lecciones aprendidas se han integrado en la planificación de acciones futuras y en la actualización de los instrumentos de gestión.
- Dispone de mecanismos formales para involucrar a los miembros de la comunidad educativa en la toma de decisiones y en la mejora de la gestión.
- Implementa procesos de evaluación de riesgos que permitan anticipar y gestionar posibles amenazas a la sostenibilidad de la gestión institucional.

**Apoyo para el agente (no oficial):**
- *Tipos de evidencia que lo sustentan:* actas de comités de gestión/consejo directivo con decisiones basadas en datos, informes de gestión, planes operativos/estratégicos actualizados, matrices de lecciones aprendidas, matrices o planes de gestión de riesgos, actas de participación de la comunidad educativa.
- *Señales de clasificación:* "toma de decisiones", "lecciones aprendidas", "evidencias", "liderazgo participativo", "gestión de riesgos", "instrumentos de gestión (PEI, PAT)".

### Estándar 1.1.2

**Enunciado.** Optimiza el uso de los recursos disponibles, teniendo como prioridad el desarrollo de los perfiles de los estudiantes de la FID y de los formadores de docentes.

**Aspectos a considerar (texto oficial):**
- La gestión de recursos (humanos, materiales, financieros y tecnológicos) disponibles está planificada y alineada con el logro de los perfiles de egreso de los estudiantes de docencia y de los formadores de docentes.
- Los recursos asignados están disponibles y son empleados en actividades formativas (curriculares, extracurriculares y de investigación) que fortalecen las competencias previstas en los perfiles de estudiantes y formadores.
- Se distribuyen los recursos para atender las necesidades específicas de la FID, de los programas de formación continua, formación en servicio, capacitación, actualización o acompañamiento docente de los formadores, evidenciando resultados en el fortalecimiento de las competencias previstas.
- Presenta resultados que demuestran cómo los recursos asignados han contribuido al cumplimiento de los objetivos de formación de la institución.

**Apoyo para el agente (no oficial):**
- *Tipos de evidencia que lo sustentan:* presupuesto/POI con asignación por actividad formativa, inventarios de recursos, planes de equipamiento, informes de ejecución presupuestal vinculados a resultados de formación, reportes de uso de laboratorios/biblioteca/tecnología.
- *Señales de clasificación:* "presupuesto", "recursos", "asignación", "ejecución presupuestal", "equipamiento", "infraestructura", "perfil de egreso", "perfil del formador".

### Estándar 1.1.3

**Enunciado.** Dispone de mecanismos o de un sistema para la gestión de la información que se usa de forma permanente para monitorear la calidad de los procesos de gestión y tomar decisiones documentadas de mejora.

**Aspectos a considerar (texto oficial):**
- Se dispone de mecanismos institucionales documentados o de un sistema de gestión de información operativo, actualizado, que integra datos sobre los procesos de gestión académica, administrativa y de soporte a los procesos formativos de sus programas.
- El sistema o mecanismos registran y actualizan datos de manera periódica conforme a un calendario, procedimiento o proceso establecido y aprobado.
- Los directivos, docentes y responsables de la gestión utilizan los mecanismos o el sistema en sus procesos de seguimiento y toma de decisiones para la mejora.
- Los mecanismos o el sistema producen reportes o indicadores que permiten analizar el desempeño de los procesos de gestión institucional y de los programas de estudio.
- Se conserva evidencia de decisiones y acciones de mejora sustentadas en la información generada por el sistema.

**Apoyo para el agente (no oficial):**
- *Tipos de evidencia que lo sustentan:* manual/ficha del sistema de información institucional, capturas o reportes generados por el sistema, tableros de indicadores, calendario de actualización de datos, actas que citan datos del sistema para decidir.
- *Señales de clasificación:* "sistema de información", "gestión de la información", "indicadores", "reportes", "tablero", "monitoreo de procesos", "datos".

### Estándar 1.1.4

**Enunciado.** Implementa su política de gobernanza educativa vinculada a la transformación digital, que incluye lineamientos específicos sobre su uso ético y responsable.

**Aspectos a considerar (texto oficial):**
- La EESP y sus programas implementan los lineamientos de transformación digital aprobados formalmente en su política de gobernanza educativa.
- Los lineamientos para el uso de inteligencia artificial y de otras tecnologías emergentes son empleados en la gestión y las actividades de formación, conforme a lo aprobado en la política.
- La política está difundida y accesible a la comunidad educativa mediante canales institucionales formales.
- Se registran los resultados de las actividades de monitoreo, evaluación y actualización de la política de gobernanza, considerando los avances en transformación digital.

**Apoyo para el agente (no oficial):**
- *Tipos de evidencia que lo sustentan:* documento de política de gobernanza educativa/transformación digital aprobado por resolución, lineamientos de uso ético de IA, evidencias de difusión (correos, intranet, talleres), informes de monitoreo/actualización de la política.
- *Señales de clasificación:* "gobernanza educativa", "transformación digital", "inteligencia artificial", "uso ético", "tecnologías emergentes", "política aprobada".

---

## 5. Factor 1.2 — Cultura de colaboración y clima institucional saludable

**Descripción del factor.** Establece las condiciones interpersonales y operativas para el desarrollo profesional y la convivencia en la EESP. Se sustenta en el desarrollo sistemático de comunidades de aprendizaje (que impulsan el trabajo colectivo y la reflexión documentada sobre la práctica) y en la ejecución de políticas que aseguren un clima institucional positivo: respeto, seguridad y valoración de la diversidad, bajo principios de interculturalidad, democracia e inclusión, e integrando la lucha contra la corrupción.

### Estándar 1.2.1

**Enunciado.** Tiene desarrolladas comunidades de aprendizaje, que generan evidencias de trabajo colectivo y de reflexión sobre la práctica educativa, en el marco de una visión compartida y de transformación de la cultura institucional.

**Aspectos a considerar (texto oficial):**
- Se dispone de un registro actualizado de la constitución y funcionamiento de comunidades de aprendizaje, identificando integrantes, objetivos y ámbitos de acción.
- Las comunidades de aprendizaje registran actas, productos, informes u otros documentos que evidencien las actividades realizadas y las reflexiones generadas.
- Los temas y resultados del trabajo de las comunidades de aprendizaje se vinculan con los objetivos institucionales y con la transformación de la cultura pedagógica institucional.
- Implementa sus procedimientos para recopilar, sistematizar y utilizar los resultados del trabajo de las comunidades de aprendizaje en los procesos de mejora académica y de gestión.

**Apoyo para el agente (no oficial):**
- *Tipos de evidencia que lo sustentan:* registro/padrón de comunidades de aprendizaje, actas de reuniones, productos o informes de reflexión pedagógica, cronogramas de sesiones, evidencia de uso de sus resultados en mejoras.
- *Señales de clasificación:* "comunidades de aprendizaje", "trabajo colectivo", "reflexión sobre la práctica", "actas", "visión compartida", "cultura institucional".

### Estándar 1.2.2

**Enunciado.** Implementa políticas que promueven un clima institucional positivo y saludable caracterizado por el respeto mutuo, la seguridad y el respeto a la diversidad, desde una perspectiva intercultural, democrática, inclusiva y de lucha contra la corrupción.

**Aspectos a considerar (texto oficial):**
- Se promueve una convivencia basada en valores éticos, igualdad de oportunidades, respeto a la diversidad, protección de poblaciones vulnerables y lucha contra la corrupción, creando un ambiente propicio para el aprendizaje, el desarrollo personal y el trabajo colaborativo.
- Se tienen políticas y procedimientos difundidos que promueven un clima institucional positivo y sirven de marco para prevenir y atender situaciones de acoso, discriminación, violencia o cualquier forma de maltrato, mediante protocolos institucionalizados.
- Se evidencia un clima institucional positivo y saludable, reflejado en los resultados de encuestas institucionales o percepciones recogidas de los actores de la comunidad educativa.
- Se desarrollan actividades que fomentan una cultura de prevención de riesgos, con medidas que garantizan la integridad física y emocional de la comunidad educativa, espacios seguros y accesibles, y protocolos de seguridad ante emergencias.
- Se tienen mecanismos de transparencia y rendición de cuentas en la gestión institucional, con espacios de participación y toma de decisiones que involucran a todos los miembros de la comunidad educativa.

**Apoyo para el agente (no oficial):**
- *Tipos de evidencia que lo sustentan:* reglamento de convivencia, protocolos contra acoso/violencia/discriminación, plan de gestión de riesgos y seguridad, resultados de encuestas de clima institucional, informes de rendición de cuentas, registros de actividades de prevención.
- *Señales de clasificación:* "clima institucional", "convivencia", "protocolos", "acoso/discriminación/violencia", "diversidad", "rendición de cuentas", "prevención de riesgos", "seguridad".

---

## 6. Índice para el clasificador (machine-readable)

```json
{
  "modelo": "SINEACE EESP 2025",
  "dimension": { "codigo": "I", "nombre": "Gestión estratégica" },
  "niveles": ["No Logrado", "Nivel 1", "Nivel 2", "Nivel 3"],
  "estandares": [
    { "codigo": "1.1.1", "factor": "1.1", "factor_nombre": "Liderazgo sistémico y participativo",
      "enunciado": "Toma de decisiones basada en evidencias y lecciones aprendidas con liderazgo sistémico y participativo",
      "palabras_clave": ["decisiones", "evidencias", "lecciones aprendidas", "liderazgo participativo", "gestión de riesgos", "instrumentos de gestión"] },
    { "codigo": "1.1.2", "factor": "1.1", "factor_nombre": "Liderazgo sistémico y participativo",
      "enunciado": "Optimización de recursos priorizando los perfiles de estudiantes de FID y formadores",
      "palabras_clave": ["recursos", "presupuesto", "ejecución presupuestal", "equipamiento", "infraestructura", "perfil de egreso", "perfil del formador"] },
    { "codigo": "1.1.3", "factor": "1.1", "factor_nombre": "Liderazgo sistémico y participativo",
      "enunciado": "Sistema o mecanismos de gestión de la información para monitorear procesos y decidir mejoras",
      "palabras_clave": ["sistema de información", "gestión de la información", "indicadores", "reportes", "tablero", "monitoreo", "datos"] },
    { "codigo": "1.1.4", "factor": "1.1", "factor_nombre": "Liderazgo sistémico y participativo",
      "enunciado": "Política de gobernanza educativa vinculada a la transformación digital con uso ético",
      "palabras_clave": ["gobernanza educativa", "transformación digital", "inteligencia artificial", "uso ético", "tecnologías emergentes"] },
    { "codigo": "1.2.1", "factor": "1.2", "factor_nombre": "Cultura de colaboración y clima institucional saludable",
      "enunciado": "Comunidades de aprendizaje que generan evidencias de trabajo colectivo y reflexión",
      "palabras_clave": ["comunidades de aprendizaje", "trabajo colectivo", "reflexión sobre la práctica", "actas", "visión compartida"] },
    { "codigo": "1.2.2", "factor": "1.2", "factor_nombre": "Cultura de colaboración y clima institucional saludable",
      "enunciado": "Políticas de clima institucional positivo: respeto, seguridad, diversidad, anticorrupción",
      "palabras_clave": ["clima institucional", "convivencia", "protocolos", "acoso", "discriminación", "diversidad", "rendición de cuentas", "prevención de riesgos"] }
  ]
}
```

---

## 7. Fuente

Sineace (2025). *Modelo de Acreditación Institucional para Escuelas de Educación Superior Pedagógica.* Consejo de Evaluación, Acreditación y Certificación de la Calidad de la Educación Superior No Universitaria (CONEACES). Lima, Perú. ISBN 978-612-4322-55-6. Reproducción autorizada citando la fuente.

> Las secciones marcadas como **"Apoyo para el agente (no oficial)"** no forman parte del texto del modelo SINEACE; son ayudas operativas para la clasificación y auditoría automática en la demo.
