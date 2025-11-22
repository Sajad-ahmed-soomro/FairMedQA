from fastapi import APIRouter
from rag_pipeline.rag_service import generate_answer

router = APIRouter()

@router.post("/ask")
async def ask_question(payload: dict):
    question = payload.get("question", "")
    if not question:
        return {"error": "Question is required"}

    result = generate_answer(question)
    return result
