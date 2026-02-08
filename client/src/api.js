const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:5000/api";

function authHeaders(token) {
  return token ? { Authorization: token } : {};
}

export async function apiFetch(path, { method = "GET", body, token } = {}) {
  const headers = {
    "Content-Type": "application/json",
    ...authHeaders(token),
  };

  const res = await fetch(`${API_BASE}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  const text = await res.text();
  try {
    return JSON.parse(text);
  } catch (e) {
    return text;
  }
}

export default apiFetch;
