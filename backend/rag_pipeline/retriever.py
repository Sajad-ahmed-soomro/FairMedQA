from sentence_transformers import SentenceTransformer
import faiss
import pickle
import os

_index = None
_chunks = None
_model = None

def _load_resources():
    global _index, _chunks, _model
    if _index is None:
        backend_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
        index_path = os.path.join(backend_dir, "rag_index.faiss")
        chunks_path = os.path.join(backend_dir, "chunks.pkl")
        if not os.path.exists(index_path) or not os.path.exists(chunks_path):
            raise FileNotFoundError("FAISS index or chunks not found. Run build_index.py first.")
        _index = faiss.read_index(index_path)
        with open(chunks_path, "rb") as f:
            _chunks = pickle.load(f)
        _model = SentenceTransformer('sentence-transformers/all-MiniLM-L6-v2')
    return _index, _chunks, _model

def retrieve(query, top_k=5, threshold=0.25):
    """
    Retrieve top-k chunks for a query. Only return results if max similarity >= threshold.
    """
    try:
        index, chunks, model = _load_resources()
        query_embedding = model.encode([query], convert_to_numpy=True)
        distances, indices = index.search(query_embedding, top_k)

        results = []
        max_score = 0.0

        for i, idx in enumerate(indices[0]):
            score = 1 / (1 + distances[0][i])  # L2 distance → similarity
            if score > max_score:
                max_score = score
            results.append({
                "text": chunks[idx]["text"],
                "title": chunks[idx].get("title", f"Source #{i+1}"),
                "url": chunks[idx].get("url", "#"),
                "similarity": score
            })

        # Production-grade filter: nothing relevant → return empty
        if max_score < threshold:
            return []

        return results

    except Exception as e:
        print(f"Error in retrieval: {e}")
        return []
