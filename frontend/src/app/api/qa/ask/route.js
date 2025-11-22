

export async function POST(req) {
  const backendUrl=process.env.RAG_SERVICE_URL
  const body = await req.json();
  
  const res = await fetch(`${backendUrl}/api/qa/ask`, { 
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  
  const data = await res.json();
  return new Response(JSON.stringify(data), { status: 200 });
}
