# Backend MediaTEC - Sistema de Gestión Clínica

Backend desarrollado con **FastAPI** para la automatización y gestión operativa de la Clínica MediaTEC.

##  Requisitos del Sistema

* **Python:** 3.14.3
* **Gestor de paquetes:** pip.
* **Entorno:** Se recomienda el uso de `venv` (virtualenv).

##  Configuración del Proyecto


Debido a que el entorno virtual (`venv/`) está excluido por seguridad y optimización (vía `.gitignore`), sigue estos pasos para configurar tu copia local:

### 1. Clonar y preparar el entorno
```bash
git clone https://github.com/Frank-Vidal-Alamo/Backend-MediaTEC.git 
cd Backend-MediaTEC

# Crear el entorno virtual
python -m venv venv

# Activar el entorno 
source venv/Scripts/activate

# Librerias que necesita

Instala todas las librerías necesarias listadas en el archivo requirements.txt 

pip install -r requirements.txt 

# Requerimientos Funcionales (RF)

RF-01	Gestión de Pacientes	El sistema debe permitir registrar, editar y consultar datos de pacientes como DNI, Historia Clínica.

RF-02	Agendamiento de Citas	Permitir la reserva de citas médicas vinculando un paciente, un médico y un horario.

RF-03	Gestión de Inventario	Controlar el stock de insumos médicos y medicamentos de la clínica.

RF-04	Cola de Atención	Sistema de tickets para el orden de llegada.

RF-05	Roles de Usuario	Diferenciar accesos entre Administrador, Médico y Recepcionista.