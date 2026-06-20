import sys
from os.path import dirname, abspath

# Agregar el directorio padre (backend/) al sys.path para que encuentre el módulo 'app'
sys.path.append(dirname(dirname(abspath(__file__))))

from app.main import app

