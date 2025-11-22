# app/api/qa.py
from fastapi import APIRouter, HTTPException
import traceback
from typing import Any, Dict
from starlette.concurrency import run_in_threadpool

from app.models.answer import AnswerRequest, AnswerResponse
from rag_pipeline.rag_service import generate_answer, stats_store, chat_store

router = APIRouter()


def _normalize_answer(raw: Any) -> Dict:
    """Ensure the response is a dict compatible with AnswerResponse."""
    if isinstance(raw, str):
        return {"answer": raw, "sources": []}
    if isinstance(raw, dict):
        return raw
    if hasattr(raw, "answer"):
        out = {"answer": getattr(raw, "answer")}
        out["sources"] = getattr(raw, "sources", [])
        return out
    return {"answer": str(raw), "sources": []}


@router.post("/ask", response_model=AnswerResponse)
async def ask_question(request: AnswerRequest):
    try:
        raw_answer = await run_in_threadpool(generate_answer, request.question)
        normalized = _normalize_answer(raw_answer)
        return normalized

    except Exception as e:
        tb = traceback.format_exc()
        print("Exception in /ask -> generate_answer:\n", tb)
        raise HTTPException(
            status_code=500, detail="Internal server error while generating answer"
        )


@router.get("/stats")
async def get_stats():
    recent = stats_store.get("recent", [])
    total = len(recent)
    total_latency = sum(q.get("latency", 0.0) for q in recent)
    total_bias = sum(q.get("bias", 0.0) for q in recent)

    avg_latency = (total_latency / total * 1000) if total > 0 else 0
    avg_bias = (total_bias / total) if total > 0 else 0

    return {
        "total": total,
        "avgLatency": round(avg_latency, 2),
        "avgBias": round(avg_bias, 2),
        "recentActivity": recent[:20]
    }


@router.get("/history")
async def get_chat_history():
    """Return last 50 chat messages from rag_service."""
    return {"messages": chat_store[:50]}
