"use client";

import { FormEvent, useState } from "react";
import Button from "@/components/ui/button";
import Section from "@/components/ui/section";
import TextLink from "@/components/ui/text-link";
import { getContact, profile } from "@/data/profile";

const fieldClass =
  "w-full rounded-none border border-line bg-transparent px-3.5 py-3 text-[1.0625rem] text-foreground outline-none focus:border-foreground";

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
    <Section id="contact" title="Contact">
      {email && (
        <a
          href={`mailto:${email}`}
          className="inline-block text-[length:clamp(1.6rem,6.2vw,2.5rem)] font-medium leading-[1.15] tracking-[-0.02em] wrap-break-word underline decoration-1 underline-offset-[0.2em] hover:decoration-2"
        >
          {email}
        </a>
      )}

      <p className="mt-3 text-muted">
        Email is the fastest way to reach me.
        {phone && (
          <>
            {" "}
            <a
              href={`tel:+62${phone.replace(/^0/, "")}`}
              className="underline decoration-1 underline-offset-4"
            >
              {phone}
            </a>
          </>
        )}
        {location && `, ${location}.`}
      </p>

      <p className="mt-2 flex flex-wrap gap-x-6">
        {profile.socials.map((social) => (
          <TextLink key={social.name} href={social.href}>
            {social.name}
          </TextLink>
        ))}
      </p>

      <div className="mt-8 border-t border-line pt-5">
        <p className="mb-4 text-[1.1875rem] font-medium">
          Or write a message here
        </p>

        <form onSubmit={handleSubmit} className="grid gap-4">
          <div>
            <label htmlFor="name" className="mb-1 block text-[15px] text-muted">
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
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
              className={fieldClass}
            />
          </div>
          <div>
            <label
              htmlFor="message"
              className="mb-1 block text-[15px] text-muted"
            >
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              required
              className={`${fieldClass} resize-none`}
            />
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Button type="submit">Send message</Button>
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
