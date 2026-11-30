# app/api/qa.py
import json

from fastapi import APIRouter
from fastapi.responses import StreamingResponse

from app.models.answer import AnswerRequest
from rag_pipeline.rag_service import generate_answer_events, stats_store, chat_store

router = APIRouter()


@router.post("/ask")
async def ask_question(request: AnswerRequest):
    def stream_events():
        for event in generate_answer_events(request.question):
            yield f"data: {json.dumps(event)}\n\n"

    return StreamingResponse(
        stream_events(),
        media_type="text/event-stream",
        headers={"Cache-Control": "no-cache", "X-Accel-Buffering": "no"},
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
