export const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export async function postJSON<T>(path: string, body: unknown): Promise<T> {
  const res = await fetch(`${API}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const msg = (await res.json().catch(() => ({} as any)))?.detail || res.statusText;
    throw new Error(String(msg));
  }
  return res.json();
}

export async function getJSON<T>(path: string, headers: Record<string,string> = {}): Promise<T> {
  const res = await fetch(`${API}${path}`, { headers });
  if (!res.ok) {
    const msg = (await res.json().catch(() => ({} as any)))?.detail || res.statusText;
    throw new Error(String(msg));
  }
  return res.json();
}

