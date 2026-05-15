from fastapi import FastAPI

app = FastAPI()

@app.get("/")
def root():
    return {
        "message": "AI Service Running"
    }

@app.post("/analyze")
def analyze():
    return {
        "incident": "CrashLoopBackOff detected",
        "suggestion": "Check environment variables"
    }
