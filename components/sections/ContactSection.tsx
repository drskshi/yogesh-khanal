"use client";

import { Linkedin, MapPin } from "lucide-react";
import { FormEvent, useState } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { profile } from "@/data/profile";

type Status =
  | { type: "idle" }
  | { type: "loading" }
  | { type: "success"; message: string }
  | { type: "error"; message: string }
  | { type: "unconfigured"; message: string };

const initial = { name: "", email: "", subject: "", message: "", company: "" };

export function ContactSection() {
  const [fields, setFields] = useState(initial);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>({ type: "idle" });

  function validate(values: typeof initial) {
    const next: Record<string, string> = {};
    if (values.name.trim().length < 2) next.name = "Enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      next.email = "Enter a valid email address.";
    }
    if (values.subject.trim().length < 2) next.subject = "Enter a subject.";
    if (values.message.trim().length < 10) {
      next.message = "Enter a message of at least 10 characters.";
    }
    return next;
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(fields);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatus({ type: "error", message: "Check the highlighted fields." });
      return;
    }

    setStatus({ type: "loading" });
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fields),
      });
      const data = (await response.json()) as { ok?: boolean; code?: string; message?: string };
      if (data.code === "unconfigured") {
        setStatus({
          type: "unconfigured",
          message:
            data.message ??
            "The contact form is not connected to an email service yet.",
        });
        return;
      }
      if (!response.ok || !data.ok) {
        setStatus({
          type: "error",
          message: data.message ?? "The message could not be sent.",
        });
        return;
      }
      setFields(initial);
      setStatus({ type: "success", message: data.message ?? "Message sent." });
    } catch {
      setStatus({
        type: "error",
        message: "The message could not be sent. Please use LinkedIn instead.",
      });
    }
  }

  return (
    <section id="contact" className="section bg-paper">
      <div className="content-shell grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
        <div>
          <SectionHeading
            eyebrow="Contact"
            title="Let's Build Meaningful Connections."
            description="I am open to professional conversations, business collaboration and suitable opportunities in business development and hospitality."
          />
          <ul className="mt-8 space-y-4 text-sm">
            <li>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 text-ink"
              >
                <Linkedin size={18} className="mt-0.5 text-accent" aria-hidden />
                <span>
                  <span className="block font-medium">LinkedIn</span>
                  <span className="text-muted">linkedin.com/in/yogeshkhanal-447190357</span>
                </span>
              </a>
            </li>
            <li className="flex items-start gap-3">
              <MapPin size={18} className="mt-0.5 text-accent" aria-hidden />
              <span>
                <span className="block font-medium text-ink">Location</span>
                <span className="text-muted">{profile.location}</span>
              </span>
            </li>
          </ul>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-muted">
            No public email address is listed on the existing site. LinkedIn is the
            confirmed way to get in touch. The form sends mail only when an email
            service is configured.
          </p>
        </div>

        <form
          onSubmit={onSubmit}
          noValidate
          className="relative rounded-2xl border border-line bg-canvas p-5 shadow-card sm:p-7"
        >
          <div className="sr-only" aria-hidden="true">
            <label htmlFor="company">Company website</label>
            <input
              id="company"
              name="company"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              value={fields.company}
              onChange={(event) => setFields({ ...fields, company: event.target.value })}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Field
              id="name"
              label="Full name"
              value={fields.name}
              error={errors.name}
              autoComplete="name"
              onChange={(value) => setFields({ ...fields, name: value })}
            />
            <Field
              id="email"
              label="Email address"
              type="email"
              value={fields.email}
              error={errors.email}
              autoComplete="email"
              onChange={(value) => setFields({ ...fields, email: value })}
            />
          </div>
          <div className="mt-4">
            <Field
              id="subject"
              label="Subject"
              value={fields.subject}
              error={errors.subject}
              onChange={(value) => setFields({ ...fields, subject: value })}
            />
          </div>
          <div className="mt-4">
            <label htmlFor="message" className="text-sm font-medium text-ink">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={6}
              value={fields.message}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? "message-error" : undefined}
              onChange={(event) => setFields({ ...fields, message: event.target.value })}
              className="mt-1.5 w-full rounded-xl border border-line bg-paper px-3 py-3 text-sm text-ink"
            />
            {errors.message ? (
              <p id="message-error" className="mt-1 text-sm text-danger">
                {errors.message}
              </p>
            ) : null}
          </div>

          <button
            type="submit"
            disabled={status.type === "loading"}
            className="mt-5 inline-flex min-h-11 items-center justify-center rounded-full bg-accent px-5 text-sm font-medium text-on-accent disabled:opacity-60"
          >
            {status.type === "loading" ? "Sending…" : "Send message"}
          </button>

          <div className="mt-4 min-h-6" aria-live="polite">
            {status.type === "success" ? (
              <p className="text-sm text-ink">{status.message}</p>
            ) : null}
            {status.type === "error" || status.type === "unconfigured" ? (
              <p className="text-sm text-slate" role="alert">
                {status.message}{" "}
                <a href={profile.linkedin} className="font-medium text-accent" target="_blank" rel="noopener noreferrer">
                  Connect on LinkedIn
                </a>
                .
              </p>
            ) : null}
          </div>
        </form>
      </div>
    </section>
  );
}

function Field({
  id,
  label,
  value,
  onChange,
  error,
  type = "text",
  autoComplete,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  type?: string;
  autoComplete?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="text-sm font-medium text-ink">
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        required
        value={value}
        autoComplete={autoComplete}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        onChange={(event) => onChange(event.target.value)}
        className="mt-1.5 w-full rounded-xl border border-line bg-paper px-3 py-3 text-sm text-ink"
      />
      {error ? (
        <p id={`${id}-error`} className="mt-1 text-sm text-danger">
          {error}
        </p>
      ) : null}
    </div>
  );
}
