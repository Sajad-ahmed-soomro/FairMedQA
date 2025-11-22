"use client"
import { useState, useRef, useEffect } from "react";
import AnswerCard from '../components/AnswerCard';
import Message from '../components/Message';
import { Send } from "lucide-react";

export default function ChatPage({ messages, setMessages, onDataUpdate }) {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesRef = useRef(null);

  // --- Load persisted chat history on mount ---
  useEffect(() => {
  async function fetchHistory() {
    try {
      const res = await fetch("/api/qa/history");
      const data = await res.json();
      console.log(data);

    if (data.messages) {
      const combined = [];

      // Reverse so the oldest messages are first
      data.messages.slice().reverse().forEach(m => {
        combined.push({
          from: "user",
          text: m.question
        });

        combined.push({
          from: "assistant",
          text: m.answer,
          meta: {
            sources: m.sources,
            confidence: m.confidence,
            biasScore: m.biasScore
          }
        });
      });

      setMessages(combined);
    }

    } catch (err) {
      console.error("Failed to fetch chat history:", err);
    }
  }

  fetchHistory();
}, [setMessages]);


  // Scroll to bottom on new messages
  useEffect(() => {
    if (messagesRef.current) {
      messagesRef.current.scrollTop = messagesRef.current.scrollHeight;
    }
  }, [messages]);

  async function handleSend() {
    if (!input.trim() || loading) return;

    const q = input.trim();
    setMessages(prev => [...prev, { from: 'user', text: q }]);
    setInput('');
    setLoading(true);

    try {
      const ans = await mockAskApi(q);
      setMessages(prev => [...prev, { from: 'assistant', text: ans.text, meta: ans }]);
      onDataUpdate(prev => ({ ...prev, total: prev.total + 1 }));
    } catch (err) {
      setMessages(prev => [...prev, { from: 'assistant', text: 'Sorry, an error occurred.' }]);
    } finally {
      setLoading(false);
    }
  }

  function renderAssistantMessage(m, idx) {
    const meta = m.meta || { sources: [], biasScore: 0, confidence: 0.85 };
    return (
      <div key={idx} className="mb-4">
        <AnswerCard answer={{ 
          text: m.text, 
          sources: meta.sources, 
          biasScore: meta.biasScore, 
          confidence: meta.confidence 
        }} />
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-6 rounded-t-2xl">
        <h2 className="text-2xl font-bold">Medical Q&A</h2>
        <p className="text-blue-100 text-sm mt-1">Evidence-based answers with bias analysis</p>
      </div>

      <div ref={messagesRef} className="flex-1 overflow-auto p-6 bg-gray-50">
        {messages.map((m, i) =>
          m.from === 'assistant' ? renderAssistantMessage(m, i) : <Message key={i} m={m} />
        )}
        {loading && (
          <div className="flex justify-start mb-4">
            <div className="bg-gray-50 border border-gray-200 p-4 rounded-2xl">
              <div className="flex items-center gap-2 text-gray-600">
                <div className="flex gap-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                </div>
                <span className="text-sm">Analyzing medical literature...</span>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="p-6 bg-white border-t border-gray-200">
        <div className="flex gap-3">
          <input
            className="flex-1 p-4 text-gray-800 rounded-xl border-2 border-gray-200 focus:border-blue-500 focus:outline-none transition-colors"
            value={input}
            placeholder="Ask a medical question..."
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSend()}
            disabled={loading}
          />
          <button
            onClick={handleSend}
            disabled={loading || !input.trim()}
            className="px-6 rounded-xl bg-blue-600 text-white font-medium hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
          >
            <Send className="w-4 h-4" />
            {loading ? 'Searching...' : 'Ask'}
          </button>
        </div>
        <p className="text-xs text-gray-500 mt-3 text-center">
          This is for informational purposes only. Always consult healthcare professionals for medical advice.
        </p>
      </div>
    </div>
  );
}

async function mockAskApi(question) {
  const res = await fetch("/api/qa/ask", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ question })
  });
  return res.json();
}
