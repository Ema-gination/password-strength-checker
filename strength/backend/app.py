# save as backend/app.py
from fastapi import FastAPI
from pydantic import BaseModel
import re

app = FastAPI()
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # allow all during development
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
with open("common_passwords.txt") as f:
    common_passwords = {line.strip().lower() for line in f if line.strip()}

class PasswordRequest(BaseModel):
    password: str

@app.post("/check_password")
def check_password(data: PasswordRequest):
    password = data.password
    score = 0

    if len(password) >= 8:
        score += 1
    if len(password) >= 12:
        score += 1
    if re.search(r"[a-z]", password):
        score += 1
    if re.search(r"[A-Z]", password):
        score += 1
    if re.search(r"[0-9]", password):
        score += 1
    if re.search(r"[!@#$%^&*(),.?\":{}|<>]", password):
        score += 1

    
    if password.lower() in common_passwords:
        return {"strength": "Very Weak 🚨"}

    if score <= 2:
        return {"strength": "Weak ❌"}
    elif score <= 4:
        return {"strength": "Medium ⚠️"}
    else:
        return {"strength": "Strong ✅"}
