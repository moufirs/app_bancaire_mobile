const BASE_URL = "http://localhost:5000";
// Exemple téléphone : const BASE_URL = "http://192.168.1.10:5000";

async function parseJson(res) {
  const text = await res.text();
  try {
    return JSON.parse(text);
  } catch {
    return { message: text };
  }
}

export async function apiPost(path, body) {
  const res = await fetch(`${BASE_URL}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  const data = await parseJson(res);
  if (!res.ok) throw new Error(data?.message || "Request failed");
  return data;
}

export async function apiGet(path, token) {
  const res = await fetch(`${BASE_URL}${path}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await parseJson(res);
  if (!res.ok) throw new Error(data?.message || "Request failed");
  return data;
}
