

# 🌐 **FairMedQA – Medical Question Answering System (RAG + FastAPI + BioMistral)**

FairMedQA is an intelligent medical question-answering system powered by a **Retrieval-Augmented Generation (RAG)** pipeline, **FastAPI**, and an optimized **BioMistral-7B GGUF** model.
It retrieves relevant biomedical evidence (PubMed, WHO documents, clinical notes) and generates **safe, evidence-grounded answers** with risk estimation.

Designed for medical developers, researchers, and healthcare assistants.

---

## 🚀 **Features**

* **🔍 Retrieval-Augmented Generation (RAG)**
  FAISS-based vector search over medical datasets.

* **🧠 BioMistral-7B-Chat GGUF Model**
  Loaded via llama.cpp for efficient local inference.

* **⚡ FastAPI Backend**
  Exposes a `/api/qa` endpoint for medical question answering.

* **📊 Risk Analysis**
  Lightweight risk & confidence scoring based on detected medical keywords.

* **🗃 Modular Architecture**
  Clear separation of backend, pipeline, models, and frontend.

* **🌐 React Frontend**
  Clean UI for entering queries, viewing responses, and visualizing retrieved evidence.

---

## 📁 **Project Structure**

```
FairMedQA/
│
├── backend/
│   ├── app/
│   │   ├── api/
│   │   │   └── qa.py
│   │   ├── models/
│   │   ├── service/
│   │   └── main.py
│   ├── rag_pipeline/
│   │   ├── build_index.py
│   │   ├── retriever.py
│   │   └── rag_service.py
│   ├── data/
│   └── models/ (GGUF weights)
│
├── frontend/  (React / Next.js)
│
└── README.md
```

---

## 🧠 **How It Works (High-Level Architecture)**

1. **User enters a medical question**
   ↓
2. **FAISS searches biomedical embeddings**
   ↓
3. **Relevant chunks passed to BioMistral LLM**
   ↓
4. **Model generates evidence-aware answer**
   ↓
5. **Risk scoring module evaluates severity**
   ↓
6. **Frontend renders response + retrieved evidence**

---

## 📦 **Installation & Setup**

### **1️⃣ Clone the Repository**

```
git clone https://github.com/Sajad-ahmed-soomro/FairMedQA.git
cd FairMedQA
```

---

## ⚙️ **Backend Setup (FastAPI + RAG)**

### **2️⃣ Create a Virtual Environment**

```
python3 -m venv venv
source venv/bin/activate
```

### **3️⃣ Install Dependencies**

```
pip install -r backend/requirements.txt
```

### **4️⃣ Download Model (Place inside backend/models/)**

```
BioMistral-7B-chat.Q4_K_S.gguf
```

*(You may also add multiple GGUF quantizations.)*

---

## 🔍 **Build FAISS Index (RAG Pipeline)**

Before running the backend, build the vector index:

```
python3 backend/rag_pipeline/build_index.py
```

This generates:

```
rag_index.faiss
chunks.pkl
```

---

## 🚀 **Run the FastAPI Backend**

```
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

Backend API will be available at:

* Swagger Docs → [http://localhost:8000/docs](http://localhost:8000/docs)
* QA Endpoint → POST `/api/qa/ask` (streams Server-Sent Events)

---

## 🌐 **Frontend Setup (React / Next.js)**

From the `frontend/` folder:

```
npm install
npm run dev
```

Frontend runs at:

```
http://localhost:3000
```

---

## 💬 **API Usage (Example)**

### **POST /api/qa/ask**

**Request:**

```json
{
  "question": "What are early symptoms of heart attack?"
}
```

**Response (Server-Sent Events):**

```text
data: {"type":"sources","sources":[...]}
data: {"type":"token","text":"..."}
data: {"type":"done","text":"...","risk":"High Risk","confidence":0.87,"sources":[...]}
```

---

## 🧪 **Testing**

You can test quickly using:

```
curl -N -X POST http://localhost:8000/api/qa/ask \
  -H "Content-Type: application/json" \
  -d '{"question": "What is diabetes?"}'
```

---

## 📸 **Screenshots (Add here later)**

### 🔹 UI – Ask a Question

*<img width="1438" height="786" alt="image" src="https://github.com/user-attachments/assets/5e436ce0-6c7e-4af1-b517-a1358c4b72df" />*


### 🔹 Backend Swagger API

*<img width="1440" height="808" alt="image" src="https://github.com/user-attachments/assets/980c955d-727b-4976-830b-36fa17695cb8" />*

---

## 🛠️ **Tech Stack**

* **FastAPI** – Backend API
* **BioMistral-7B GGUF** – LLM
* **FAISS** – Vector Search
* **SentenceTransformers** – Embeddings
* **Python** – RAG Logic
* **React / Next.js** – Frontend
* **Uvicorn** – Server


---

## 🛡️ **Disclaimer**

FairMedQA **does not provide medical advice**.
Generated answers are for **informational and educational purposes only**.
Always consult a licensed medical professional for real-world decisions.

---

## 🤝 **Contributing**

Pull requests are welcome!
Feel free to open issues or suggestions.

---

## 📄 **License**

MIT License.

---

