from .retriever import retrieve
from llama_cpp import Llama
import os
import random
import time
from datetime import datetime

_llm = None
_model_loaded = False
chat_store = []

stats_store = {
    "total": 0,
    "total_latency": 0.0,
    "total_bias": 0.0,
    "recent": []
}

def _load_model():
    global _llm, _model_loaded
    if not _model_loaded:
        try:
            MODEL_PATH = os.path.join("models", "BioMistral-7B-chat.Q4_K_S.gguf")
            if not os.path.exists(MODEL_PATH):
                raise FileNotFoundError(f"GGUF model not found at {MODEL_PATH}")
            _llm = Llama(model_path=MODEL_PATH, n_ctx=4096, n_threads=4, n_gpu_layers=0)
            _model_loaded = True
        except Exception as e:
            print(f"Error loading GGUF model: {e}")
            _model_loaded = False
    return _llm

def compute_risk_and_confidence(answer_text):
    high_risk = ["heart attack", "myocardial infarction", "stroke", "severe", "critical"]
    medium_risk = ["moderate", "persistent", "ongoing pain"]
    t = answer_text.lower()
    if any(k in t for k in high_risk):
        return "High Risk", random.uniform(0.7, 0.95)
    if any(k in t for k in medium_risk):
        return "Medium Risk", random.uniform(0.5, 0.7)
    return "Low Risk", random.uniform(0.3, 0.5)

def generate_answer_events(query: str):
    start = time.time()
    try:
        context_docs = retrieve(query, top_k=5, threshold=0.4)
        sources = [
            {"title": d.get("title", "N/A"), "url": d.get("url", "#")}
            for d in context_docs
        ]
        yield {"type": "sources", "sources": sources}

        if not context_docs:
            answer_text = "I have no idea."
            confidence = bias_score = 0.0
            risk = "Unknown"
            yield {"type": "token", "text": answer_text}
        else:
            context = "\n\n".join([d["text"] for d in context_docs])
            llm = _load_model()
            if llm is None:
                answer_text = "Could not load GGUF model"
                confidence = bias_score = 0.0
                risk = "Unknown"
                yield {"type": "token", "text": answer_text}
            else:
                prompt = f"""
You are a professional medical expert. Use the context below to answer the user's question concisely.
Cite sources if possible.
If the context is not relevant or insufficient, respond strictly with:
'I have no idea.'

Context:
{context}

Question: {query}

Answer:
"""
                answer_parts = []
                response = llm(
                    prompt,
                    max_tokens=256,
                    temperature=0.7,
                    top_p=0.9,
                    stream=True,
                )
                for chunk in response:
                    token = chunk["choices"][0]["text"]
                    if token:
                        answer_parts.append(token)
                        yield {"type": "token", "text": token}

                answer_text = "".join(answer_parts).strip()
                risk, confidence = compute_risk_and_confidence(answer_text)
                bias_score = random.uniform(0.0, 0.2)

        latency = time.time() - start

        stats_store["total"] += 1
        stats_store["total_latency"] += latency
        stats_store["total_bias"] += bias_score
        stats_store["recent"].insert(0, {
            "query": query,
            "time": datetime.now().strftime("%I:%M %p"),
            "bias": round(bias_score, 2),
            "latency": latency
        })
        stats_store["recent"] = stats_store["recent"][:20]

        chat_store.insert(0, {
            "question": query,
            "answer": answer_text,
            "sources": sources,
            "confidence": round(confidence, 2),
            "biasScore": round(bias_score, 2),
            "risk": risk,
            "time": datetime.now().strftime("%I:%M %p")
        })
        chat_store[:] = chat_store[:50]

        yield {
            "type": "done",
            "text": answer_text,
            "sources": sources,
            "confidence": round(confidence, 2),
            "biasScore": round(bias_score, 2),
            "risk": risk,
            "latency": latency
        }

    except Exception as e:
        print(f"Error generating answer: {e}")
        yield {"type": "error", "message": str(e)}


def generate_answer(query: str):
    for event in generate_answer_events(query):
        if event["type"] == "done":
            return {key: value for key, value in event.items() if key != "type"}
        if event["type"] == "error":
            return {
                "text": f"Error: {event['message']}",
                "sources": [],
                "confidence": 0.0,
                "biasScore": 0.0,
                "risk": "Unknown",
                "latency": 0.0,
            }
