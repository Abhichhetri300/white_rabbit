'''
Project:  
Author: 
'''


from fastapi import FastAPI, Body

app = FastAPI()


@app.get("/")

def home():
    return {"message": "MIMO is awake."}


@app.post("/api/message")
def receive_message(message: dict = Body()):
    return {"received": message}


