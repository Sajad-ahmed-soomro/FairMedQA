from sentence_transformers import SentenceTransformer
import faiss
import os
import pickle
import json

def chunk_text(text, chunk_size=300, overlap=50):
    words = text.split()
    chunks = []
    for i in range(0, len(words), chunk_size - overlap):
        chunk = ' '.join(words[i:i + chunk_size])
        if chunk:
            chunks.append(chunk)
    return chunks

def build_index():
    print("🔥 build_index.py started")
    model = SentenceTransformer('sentence-transformers/all-MiniLM-L6-v2')

    script_dir = os.path.dirname(os.path.abspath(__file__))
    backend_dir = os.path.dirname(script_dir)
    data_dir = os.path.join(script_dir, "data", "pubmed")

    if not os.path.exists(data_dir):
        raise FileNotFoundError(f"Data directory not found: {data_dir}")

    # Load documents
    docs = []
    for file in os.listdir(data_dir):
        if not file.endswith(".json"):
            continue
        file_path = os.path.join(data_dir, file)
        with open(file_path, "r", encoding="utf-8") as f:
            data = json.load(f)
            for key, val in data.items():
                if isinstance(val, dict):
                    question = val.get("QUESTION", "").strip()
                    long_answer = val.get("LONG_ANSWER", "").strip()
                    contexts = val.get("CONTEXTS", [])
                    url = val.get("URL", "#")  # optional URL in your JSON
                    for text in [question, long_answer] + contexts:
                        if text:
                            docs.append({"text": text, "title": key, "url": url})
                elif isinstance(val, str):
                    docs.append({"text": val.strip(), "title": key, "url": "#"})
    
    if not docs:
        raise ValueError("❌ No documents found to index!")

    # Chunk and track sources
    all_chunks = []
    for doc in docs:
        chunks = chunk_text(doc["text"])
        for c in chunks:
            all_chunks.append({
                "text": c,
                "title": doc["title"],
                "url": doc["url"]
            })

    # Embeddings
    embeddings = model.encode([c["text"] for c in all_chunks], show_progress_bar=True, convert_to_numpy=True)

    # FAISS index
    dimension = embeddings.shape[1]
    index = faiss.IndexFlatL2(dimension)
    index.add(embeddings)

    # Save index and chunks
    faiss.write_index(index, os.path.join(backend_dir, "rag_index.faiss"))
    with open(os.path.join(backend_dir, "chunks.pkl"), "wb") as f:
        pickle.dump(all_chunks, f)

    print(f"✅ RAG index built: {len(all_chunks)} chunks, {index.ntotal} vectors")

if __name__ == "__main__":
    build_index()
