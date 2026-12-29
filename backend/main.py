'''
Project:  
Author: 
'''

from fastapi import Request
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates
from fastapi import FastAPI, Body
#To read system info (windows)
import psutil
import time
#importing file from docker 
from backend.docker_monitor import get_containers

#cmd to run uvicorn (python -m uvicorn backend.main:app --reload)

#Setting up the fastapi creating variable to store data of fastapi into an app
app = FastAPI()

#creating template of our html and css so i can see my html in browser
templates = Jinja2Templates(directory="templates")
app.mount("/static", StaticFiles(directory="static"), name="static")





#real functions to run the app and sending data to our website
@app.get("/")


def home(request: Request):
    return templates.TemplateResponse(
        request=request,
        name = "index.html"
        )

@app.get("/api/status")  
def get_status():
    #gets data from windows's cpu and memory
    cpu = psutil.cpu_percent(interval=0.5)
    memory = psutil.virtual_memory()

    #get inform of disk
    disk = psutil.disk_usage("c:\\")
    disk_total = round(disk.total / (1024 ** 3), 2)
    disk_used = round(disk.used / (1024 ** 3), 2)
    disk_free = round(disk.free / (1024 ** 3), 2)

    #gets uptime days, hours
    uptime_seconds = time.time() - psutil.boot_time()

    hours = int(uptime_seconds // 3600)
    days = hours // 24 
    hours = hours % 24

    return {
        "name": "MIMO",
        "status": "online",
        "version": "0.1",
        "cpu": cpu,
        "ram": memory.percent,
        "temperature": 48,
        "uptime": f"{days} days, {hours} hours",
        "disk_total": disk_total,
        "disk_used": disk_used,
        "disk_free": disk_free
    }



@app.get("/api/docker")
def docker_status():
    return get_containers()

@app.post("/api/message")
def receive_message(message: dict = Body()):
    return {"received": message}


