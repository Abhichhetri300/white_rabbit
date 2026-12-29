'''
Project:  
Author: 
'''

from fastapi import Request
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates
from fastapi import FastAPI, Body

app = FastAPI()
templates = Jinja2Templates(directory="templates")
app.mount("/static", StaticFiles(directory="static"), name="static")

@app.get("/")


def home(request: Request):
    return templates.TemplateResponse(
        request=request,
        name = "index.html"
        )

@app.get("/api/status")  
def get_status():
    return {
        "name": "MIMO",
        "status": "online",
        "version": "0.1",
        "cpu": 35,
        "ram": 62,
        "temperature": 48,
        "uptime": "2 days, 4 hours"
    }


@app.post("/api/message")
def receive_message(message: dict = Body()):
    return {"received": message}


