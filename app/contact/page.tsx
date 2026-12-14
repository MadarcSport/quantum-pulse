import type { Metadata } from "next";
import { ContactForm } from "./contact-form";
import styles from "./contact.module.css";

export const metadata: Metadata = {
  title: "Contact | Quantum Pulse",
  description: "Send a message to Quantum Pulse.",
};

export default function ContactPage() {
  return (
    <main className={styles.page}>
      <h1>Contact us</h1>
      <p>You can also email <a href="mailto:contact@quantum-sector.com">contact@quantum-sector.com</a>.</p>
      <ContactForm />
    </main>
  );
}
