"use server";

import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { getNewsletterConfig } from "./ebook-request-config";

async function postToBrevo(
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

export async function requestEbook(
  _previousMessage: string,
  formData: FormData,
): Promise<string> {
  const submittedEmail = formData.get("email");
  const email = typeof submittedEmail === "string" ? submittedEmail.trim() : "";

  if (email.length > 254 || !/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(email)) {
    return "Enter a valid email address.";
  }

  const apiKey = process.env.BREVO_API_KEY?.trim();
  if (!apiKey) {
    return "Ebook delivery is temporarily unavailable.";
  }

  try {
    const pdf = await readFile(join(process.cwd(), "Welcome_to_quantum_leap.pdf"));
    await postToBrevo("smtp/email", apiKey, {
      sender: { email: "contact@quantum-sector.com", name: "Quantum Sector" },
      to: [{ email }],
      subject: "Your Quantum Leap ebook",
      htmlContent: "<p>Thanks for requesting the ebook. Your copy of <em>Welcome to the Quantum Leap</em> is attached.</p>",
      attachment: [{ name: "Welcome_to_quantum_leap.pdf", content: pdf.toString("base64") }],
    });
  } catch (error) {
    console.error("Ebook delivery failed", error);
    return "We couldn’t send the ebook. Please try again.";
  }

  const newsletter = getNewsletterConfig();
  if (formData.get("newsletter") !== "on" || !newsletter) {
    return "Check your inbox for the ebook PDF.";
  }

  try {
    await postToBrevo("contacts/doubleOptinConfirmation", apiKey, {
      email,
      includeListIds: [newsletter.listId],
      templateId: newsletter.templateId,
      redirectionUrl: newsletter.redirectUrl,
    });
    return "Check your inbox for the ebook PDF and a separate email to confirm your newsletter subscription.";
  } catch (error) {
    console.error("Newsletter confirmation failed", error);
    return "Your ebook is on its way. We couldn’t send the newsletter confirmation.";
  }
}
