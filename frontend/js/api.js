/**
 * AgroAssist API client stub (PRD §5 contract).
 *
 * Owner: Frontend Dev 2 (Person 2 — Integration & State).
 * Set API_BASE_URL when harmonizing with the FastAPI backend.
 */

export const API_BASE_URL = "";

export async function checkHealth() {
  if (!API_BASE_URL) return null;
  const res = await fetch(`${API_BASE_URL}/api/v1/health`);
  if (!res.ok) throw new Error(`Health check failed (${res.status})`);
  return res.json();
}

export async function sendChatQuery({ query, filters = {}, top_k = 5 }) {
  if (!API_BASE_URL) return null;
  const res = await fetch(`${API_BASE_URL}/api/v1/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query, filters, top_k }),
  });
  if (!res.ok) throw new Error(`Chat request failed (${res.status})`);
  return res.json();
}

export async function listDocuments() {
  if (!API_BASE_URL) return null;
  const res = await fetch(`${API_BASE_URL}/api/v1/documents`);
  if (!res.ok) throw new Error(`Documents request failed (${res.status})`);
  return res.json();
}
