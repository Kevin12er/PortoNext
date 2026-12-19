"use client";

import { type FormEvent, useState } from "react";
import Button from "@/components/ui/button";
import Section from "@/components/ui/section";
import TextLink from "@/components/ui/text-link";
import { getContact, profile } from "@/data/profile";

// Web3Forms access keys are meant to be public. Restrict this key to your
// domain in the Web3Forms dashboard, and optionally set NEXT_PUBLIC_WEB3FORMS_KEY.
const ACCESS_KEY =
  process.env.NEXT_PUBLIC_WEB3FORMS_KEY ??
  "40939a71-5b78-4bfa-ad39-25a80e0d3181";

const fieldClass =
  "w-full rounded-[2px] border border-line bg-transparent px-3.5 py-3 text-[1.0625rem] text-foreground placeholder:text-muted/70 focus:border-accent";

export default function Contact() {
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState("");
  const email = getContact("email");

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    formData.append("access_key", ACCESS_KEY);

    setSending(true);
    setStatus("Sending…");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const data = await response.json();

      if (data.success) {
        form.reset();
        setStatus("Message sent. I’ll reply by email soon.");
      } else {
        setStatus(`Couldn’t send your message. Please email ${email} directly.`);
      }
    } catch {
      setStatus(
        `Couldn’t reach the server. Check your connection or email ${email} directly.`,
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <Section id="contact" title="Contact" side>
      {email && (
        <a
          href={`mailto:${email}`}
          className="mb-6 inline-block text-[length:clamp(1.6rem,5.2vw,3.6rem)] leading-[1.1] tracking-[-0.02em] wrap-break-word underline decoration-line decoration-1 underline-offset-[0.2em] transition-colors hover:text-accent hover:decoration-accent"
        >
          {email}
        </a>
      )}

      <p className="text-muted">Email is the fastest way to reach me.</p>

      <p className="mt-2 flex flex-wrap gap-x-6">
        {profile.socials.map((social) => (
          <TextLink key={social.name} href={social.href}>
            {social.name}
          </TextLink>
        ))}
        <TextLink href="/Kevin_ATS_CV.pdf">Resume (PDF)</TextLink>
      </p>

      <form
        onSubmit={onSubmit}
        aria-labelledby="contact-form-title"
        className="mt-12 grid max-w-[38rem] gap-4 border-t border-line pt-7"
      >
        <p id="contact-form-title" className="text-[1.35rem] tracking-[-0.01em]">
          Or write a message here
        </p>
        <div>
          <label htmlFor="name" className="mb-1 block text-[15px] text-muted">
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="Your Name"
            className={fieldClass}
          />
        </div>
        <div>
          <label htmlFor="email" className="mb-1 block text-[15px] text-muted">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="email@example.com"
            className={fieldClass}
          />
        </div>
        <div>
          <label htmlFor="message" className="mb-1 block text-[15px] text-muted">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            required
            placeholder="Drop your message here..."
            className={`${fieldClass} resize-y`}
          />
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <Button type="submit" disabled={sending}>
            Send message
          </Button>
          {status && (
            <p className="text-muted" role="status">
              {status}
            </p>
          )}
        </div>
      </form>
    </Section>
  );
}
