from fastapi import FastAPI
from app.api import qa

app=FastAPI(title="FairMedQA Backend")

app.include_router(qa.router,prefix="/api/qa",tags=["QA"])
app.include_router(qa.router,prefix="/api/user",tags=["QA"])

@app.get("/")
async def root():
    return {"message":"FairMedQA backend is running"}

