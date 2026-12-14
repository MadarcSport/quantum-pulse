"use server";

import { postToBrevo } from "../lib/brevo";

type ContactResult = {
  status: "idle" | "error" | "sent";
  message: string;
};

const contactEmail = "contact@quantum-sector.com";
const sent: ContactResult = {
  status: "sent",
  message: "Thanks for your message. We’ll reply by email.",
};

function readField(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

export async function sendContactMessage(formData: FormData): Promise<ContactResult> {
  if (readField(formData, "website")) return sent;

  const name = readField(formData, "name");
  const email = readField(formData, "email");
  const message = readField(formData, "message");

  if (!name || name.length > 100 || !message || message.length > 3000) {
    return { status: "error", message: "Enter your name and a message of up to 3,000 characters." };
  }

  if (email.length > 254 || !/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/.test(email)) {
    return { status: "error", message: "Enter a valid email address." };
  }

  const apiKey = process.env.BREVO_API_KEY?.trim();
  if (apiKey) {
    try {
      await postToBrevo("smtp/email", apiKey, {
        sender: { email: contactEmail, name: "Quantum Sector" },
        to: [{ email: contactEmail }],
        replyTo: { email },
        subject: "Quantum Pulse website contact",
        textContent: `Name: ${name}\nEmail: ${email}\n\n${message}`,
        tags: ["website-contact"],
      });
      return sent;
    } catch (error) {
      console.error("Contact message delivery failed", error);
    }
  }

  return { status: "error", message: "We couldn’t send your message. Please try again or email us directly." };
}
