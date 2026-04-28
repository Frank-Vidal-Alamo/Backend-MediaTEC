from fastapi import FastAPI

# Esta es la variable "app" que Uvicorn está buscando para el servidor local
app = FastAPI()

@app.get("/")
def home():
    return {"mensaje": "Bienvenido al Backend de MediaTEC", "estado": "Activo"}

@app.get("/status")
def get_status():
    return {"v": "1.0.0", "db": "pendiente"}