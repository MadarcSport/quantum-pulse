"use client";

import { useActionState } from "react";
import { requestEbook } from "./request-ebook";
import styles from "./page.module.css";

export function EbookRequestForm({
  newsletterEnabled,
}: {
  newsletterEnabled: boolean;
}) {
  const [message, formAction, pending] = useActionState(requestEbook, "");

  return (
    <section
      className={styles.ebookRequest}
      aria-labelledby="ebook-request-heading"
    >
      <h2 id="ebook-request-heading">Get the ebook</h2>
      <form action={formAction}>
        <label htmlFor="ebook-request-email">Email address</label>
        <input
          id="ebook-request-email"
          name="email"
          type="email"
          autoComplete="email"
          maxLength={254}
          required
        />
        {newsletterEnabled && (
          <label className={styles.newsletterOption}>
            <input type="checkbox" name="newsletter" />
            I’d also like to receive the Quantum_Sector newsletter.
          </label>
        )}
        <button type="submit" disabled={pending}>
          {pending ? "Sending…" : "Send me the ebook"}
        </button>
        <div role="status">{message}</div>
      </form>
    </section>
  );
}
