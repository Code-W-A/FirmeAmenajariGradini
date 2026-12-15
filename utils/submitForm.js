// Posts a public form to its API route. Resolves to { ok: true } only when
// the server confirms the submission was stored, else { ok: false, error }.
export async function submitForm(url, payload) {
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await response.json().catch(() => ({}));
    if (response.ok && data.ok) return { ok: true };
    return { ok: false, error: data.error };
  } catch {
    return { ok: false };
  }
}
