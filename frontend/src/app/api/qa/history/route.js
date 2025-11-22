// app/api/qa/history/route.js
export async function GET() {

  const backendUrl=process.env.RAG_SERVICE_URL
  try {
    const res = await fetch(`${backendUrl}/api/qa/history`, {
      method: 'GET',
      headers: { 'Content-Type': 'application/json' },
    });

    if (!res.ok) {
      throw new Error(`Failed to fetch chat history: ${res.statusText}`);
    }

    const data = await res.json();
    return new Response(JSON.stringify(data), { status: 200 });
  } catch (err) {
    console.error("Error fetching chat history:", err);
    return new Response(JSON.stringify({ messages: [] }), { status: 500 });
  }
}
