"use client";

import { FormEvent, useState } from "react";
import ContactItem from "@/components/ui/contact-item";
import Section from "@/components/ui/section";
import SectionTitle from "@/components/ui/section-title";
import TextLink from "@/components/ui/text-link";
import { getContact, profile } from "@/data/profile";

const fieldClass =
  "w-full rounded-md border border-line bg-card px-4 py-3 text-base text-foreground outline-none focus:border-accent";

export default function Contact() {
  const [status, setStatus] = useState("");
  const email = getContact("email");
  const phone = getContact("phone");
  const location = getContact("location");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("Sending...");

    const form = event.currentTarget;
    const formData = new FormData(form);

    formData.append(
      "access_key",
      process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ?? "",
    );
    formData.append("subject", "New message from portfolio");
    formData.append("from_name", "Portfolio Contact Form");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const data = await response.json();

      if (data.success) {
        setStatus("Message sent successfully!");
        form.reset();
      } else {
        setStatus("Something went wrong. Please try again.");
      }
    } catch {
      setStatus("Something went wrong. Please try again.");
    }
  }

  return (
    <Section id="contact" labelledBy="contact-title" className="pt-20 md:pt-32">
      <SectionTitle
        id="contact-title"
        note="Email is the fastest way to reach me."
      >
        Contact
      </SectionTitle>

      {email && (
        <a
          href={`mailto:${email}`}
          className="mt-8 inline-block font-display text-3xl font-bold leading-tight tracking-tight wrap-break-word underline decoration-1 underline-offset-8 hover:decoration-2 md:text-6xl"
        >
          {email}
        </a>
      )}

      <div className="mt-14 grid gap-12 md:grid-cols-[5fr_6fr] md:gap-20">
        <div className="min-w-0">
          <ul className="border-b border-line">
            {phone && (
              <ContactItem
                label="phone"
                value={phone}
                href={`tel:+62${phone.replace(/^0/, "")}`}
              />
            )}
            {location && <ContactItem label="location" value={location} />}
          </ul>

          <ul className="mt-6 flex flex-wrap gap-x-6">
            {profile.socials.map((social) => (
              <li key={social.name}>
                <TextLink href={social.href}>{social.name}</TextLink>
              </li>
            ))}
          </ul>
        </div>

        <form onSubmit={handleSubmit} className="grid min-w-0 gap-5">
          <p className="max-w-md text-muted">
            Have a project in mind, a question, or just want to say hi? Drop me
            a message and I&apos;ll get back to you as soon as possible.
          </p>

          <div className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label htmlFor="name" className="text-sm text-muted">
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Your name"
                required
                className={fieldClass}
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="email" className="text-sm text-muted">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="you@example.com"
                required
                className={fieldClass}
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="message" className="text-sm text-muted">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              placeholder="Write your message..."
              required
              rows={5}
              className={`${fieldClass} resize-none`}
            />
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="submit"
              className="inline-flex min-h-11 items-center rounded-md bg-foreground px-6 font-medium text-background hover:bg-white"
            >
              Send message
            </button>

            {status && (
              <p className="text-muted" role="status">
                {status}
              </p>
            )}
          </div>
        </form>
      </div>
    </Section>
  );
}
