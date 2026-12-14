"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import { sendContactMessage } from "./send-contact-message";
import styles from "./contact.module.css";

type ContactResult = Awaited<ReturnType<typeof sendContactMessage>>;

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [result, formAction, pending] = useActionState<ContactResult, FormData>(
    async (_previous, formData) => {
      const result = await sendContactMessage(formData);
      if (result.status === "sent") {
        setName("");
        setEmail("");
        setMessage("");
      }
      return result;
    },
    { status: "idle", message: "" },
  );

  return (
    <form action={formAction} className={styles.form}>
      <fieldset disabled={pending} className={styles.fields}>
        <label>
          Name
          <input name="name" autoComplete="name" required maxLength={100}
            value={name} onChange={(event) => setName(event.target.value)} />
        </label>
        <label>
          Email
          <input name="email" type="email" autoComplete="email" required maxLength={254}
            value={email} onChange={(event) => setEmail(event.target.value)} />
        </label>
        <label>
          Message
          <textarea name="message" rows={6} required maxLength={3000}
            value={message} onChange={(event) => setMessage(event.target.value)} />
        </label>
        <div hidden>
          <label>Website <input name="website" tabIndex={-1} autoComplete="off" /></label>
        </div>
        <p>We use your details to respond. See our <Link href="/privacy">Privacy Policy</Link>.</p>
        <button type="submit">{pending ? "Sending…" : "Send message"}</button>
      </fieldset>
      <p role="status">{result.message}</p>
    </form>
  );
}
