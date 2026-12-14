export async function postToBrevo(
  path: string,
  apiKey: string,
  body: object,
) {
  const response = await fetch(`https://api.brevo.com/v3/${path}`, {
    method: "POST",
    headers: {
      "api-key": apiKey,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(10_000),
  });

  if (!response.ok) {
    const details = await response.json().catch(() => null);
    const code = typeof details?.code === "string" && /^[a-z_]{1,60}$/.test(details.code)
      ? ` (${details.code})`
      : "";
    const ipBlocked = typeof details?.message === "string" &&
      /(?:unrecogni[sz]ed|unauthori[sz]ed|blocked) IP/i.test(details.message);
    const reason = ipBlocked ? " — Brevo blocked the server IP" : "";
    throw new Error(`Brevo ${path} returned HTTP ${response.status}${code}${reason}`);
  }
}
