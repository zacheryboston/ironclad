"use client";

import { FormEvent, useState } from "react";
import { Footer, Header } from "../components";
import "./contact.css";

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSubmitting(true);

    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(result.error || "We couldn’t send your message. Please try again.");
      }

      form.reset();
      setSubmitted(true);
    } catch (submissionError) {
      setError(submissionError instanceof Error ? submissionError.message : "We couldn’t send your message. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return <main className="contact-page">
    <section className="contact-hero"><Header current="contact" /><div className="contact-title"><span className="eyebrow">Contact Ironclad</span><h1>Start a <span className="accent">conversation.</span></h1><p>Tell us a little about what you need protected. We’ll review your message and follow up to discuss the right path forward.</p></div></section>
    <section className="contact-section"><div><span className="eyebrow">Send a message</span><h2>We’re ready when you are.</h2><p>Use the form to share your needs, timeline, and the best way to reach you.</p></div><form className="contact-form" onSubmit={handleSubmit}><label htmlFor="name">Name<input id="name" name="name" autoComplete="name" required /></label><label htmlFor="email">Email<input id="email" name="email" type="email" autoComplete="email" required /></label><label htmlFor="phone">Phone <span>(optional)</span><input id="phone" name="phone" type="tel" autoComplete="tel" /></label><label htmlFor="message">Message<textarea id="message" name="message" required /></label><button className="button" type="submit" disabled={submitting}>{submitting ? "Sending…" : "Send message"}</button>{submitted && <p className="form-status" role="status">Thank you. Your message has been sent.</p>}{error && <p className="form-status" role="alert">{error}</p>}</form></section>
    <Footer />
  </main>;
}
