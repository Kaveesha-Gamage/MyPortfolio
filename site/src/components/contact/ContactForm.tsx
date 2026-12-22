"use client";

import { AnimatePresence, motion } from "motion/react";
import { useRef, useState, type ChangeEvent, type FocusEvent, type FormEvent } from "react";
import { limits, validateContact, validateField, type ContactErrors, type ContactInput } from "@/lib/contact";
import { site } from "@/config/site";
import { real } from "@/lib/placeholder";
import { CheckIcon } from "@/components/ui/Icons";
import { asset, isStaticSite } from "@/lib/paths";

type Status = "idle" | "sending" | "sent" | "error";
const empty: ContactInput = { name: "", email: "", subject: "", message: "" };

export function ContactForm() {
  const [values, setValues] = useState<ContactInput>(empty);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof ContactInput, boolean>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [notice, setNotice] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const email = real(site.email);

  function onChange(e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const field = e.target.name as keyof ContactInput;
    setValues((v) => ({ ...v, [field]: e.target.value }));
    // Clear an error as soon as the input becomes valid; don't add new errors while typing.
    if (errors[field] && !validateField(field, e.target.value)) {
      setErrors((er) => ({ ...er, [field]: undefined }));
    }
  }

  function onBlur(e: FocusEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const field = e.target.name as keyof ContactInput;
    setTouched((t) => ({ ...t, [field]: true }));
    setErrors((er) => ({ ...er, [field]: validateField(field, e.target.value) }));
  }

  function openMailApp() {
    if (!email) return false;
    const subject = encodeURIComponent(values.subject || `Portfolio message from ${values.name}`);
    const body = encodeURIComponent(`${values.message}\n\n${values.name}\n${values.email}`);
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
    return true;
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const found = validateContact(values);
    setErrors(found);
    setTouched({ name: true, email: true, subject: true, message: true });
    const firstInvalid = (Object.keys(found) as (keyof ContactInput)[])[0];
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    // The static GitHub Pages build has no server, so hand the message to the visitor's email app.
    if (isStaticSite) {
      if (openMailApp()) {
        setNotice("Your email app should open with the message filled in. Send it from there.");
      } else {
        setStatus("error");
        setNotice("Messages can't be sent from this form yet. Contact me on LinkedIn instead.");
      }
      return;
    }

    setStatus("sending");
    setNotice("");
    const honeypot = (formRef.current?.elements.namedItem("company") as HTMLInputElement | null)?.value ?? "";
    try {
      const res = await fetch(asset("/api/contact"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, company: honeypot }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string; errors?: ContactErrors; fallback?: string };
      if (res.ok) {
        setStatus("sent");
        setValues(empty);
        setTouched({});
        return;
      }
      if (data.errors) setErrors(data.errors);
      if (data.fallback === "mailto" && openMailApp()) {
        setStatus("idle");
        setNotice("Your email app should open with the message filled in. Send it from there.");
        return;
      }
      setStatus("error");
      setNotice(
        data.fallback === "mailto"
          ? "Messages can't be sent from this form yet. Contact me on LinkedIn instead."
          : (data.error ?? "The message couldn't be sent. Check your connection and try again."),
      );
    } catch {
      setStatus("error");
      setNotice("The message couldn't be sent. Check your connection and try again.");
    }
  }

  if (status === "sent") {
    return (
      <motion.div
        role="status"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex h-full flex-col items-start justify-center border border-earth/25 bg-sand/70 p-8 sm:p-12"
      >
        <span className="grid size-12 place-items-center rounded-full bg-terra text-paper">
          <CheckIcon />
        </span>
        <h3 className="title-serif mt-6 text-[2rem] text-charcoal">Message sent</h3>
        <p className="mt-2 text-earth">Thanks for getting in touch. I&apos;ll reply to the email address you gave.</p>
        <button type="button" onClick={() => setStatus("idle")} className="mt-6 text-sm font-semibold text-charcoal underline decoration-terra decoration-2 underline-offset-[6px] hover:text-earth">
          Write another message
        </button>
      </motion.div>
    );
  }

  const field = (name: keyof ContactInput) => ({
    id: `contact-${name}`,
    name,
    value: values[name],
    onChange,
    onBlur,
    "aria-invalid": Boolean(touched[name] && errors[name]),
    "aria-describedby": errors[name] ? `contact-${name}-error` : undefined,
    className: `w-full rounded-[2px] border bg-paper px-4 py-3 text-charcoal placeholder:text-earth/60 transition-[border-color,box-shadow] duration-300 focus:outline-none focus-visible:outline-none focus:ring-2 ${
      touched[name] && errors[name] ? "border-2 border-terra focus:ring-terra/25" : "border-earth/30 hover:border-earth/60 focus:border-terra focus:ring-terra/20"
    }`,
  });

  const errorText = (name: keyof ContactInput) =>
    touched[name] && errors[name] ? (
      <p id={`contact-${name}-error`} className="mt-2 flex items-start gap-2 text-sm font-medium text-earth">
        <span aria-hidden className="mt-[0.45rem] size-1.5 shrink-0 rotate-45 bg-terra" />
        {errors[name]}
      </p>
    ) : null;

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="relative border border-earth/25 bg-sand/70 p-6 sm:p-10" aria-describedby="contact-form-note">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="label mb-2 block text-charcoal">Name</label>
          <input {...field("name")} type="text" autoComplete="name" maxLength={limits.name} required />
          {errorText("name")}
        </div>
        <div>
          <label htmlFor="contact-email" className="label mb-2 block text-charcoal">Email</label>
          <input {...field("email")} type="email" autoComplete="email" inputMode="email" placeholder="name@company.com" required />
          {errorText("email")}
        </div>
      </div>
      <div className="mt-5">
        <label htmlFor="contact-subject" className="label mb-2 block text-charcoal">
          Subject <span className="font-normal text-earth">(optional)</span>
        </label>
        <input {...field("subject")} type="text" maxLength={limits.subject} />
        {errorText("subject")}
      </div>
      <div className="mt-5">
        <label htmlFor="contact-message" className="label mb-2 block text-charcoal">Message</label>
        <textarea {...field("message")} rows={6} maxLength={limits.message} required className={`${field("message").className} resize-y`} />
        <div className="flex justify-between gap-4">
          {errorText("message") ?? <span />}
          <span className="mt-2 text-xs text-earth tabular-nums" aria-hidden>
            {values.message.length}/{limits.message}
          </span>
        </div>
      </div>

      {/* Honeypot: hidden from people and assistive tech. */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="contact-company">Company</label>
        <input id="contact-company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p id="contact-form-note" className="text-sm text-earth">I&apos;ll reply to the email address you enter.</p>
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex h-12 items-center justify-center gap-2.5 rounded-[2px] bg-terra px-7 text-[1.1875rem] font-bold text-paper shadow-[0_10px_22px_-14px_rgba(157,96,75,0.75)] transition-[background-color,transform] duration-300 hover:-translate-y-0.5 hover:bg-earth disabled:cursor-wait disabled:opacity-70"
        >
          {status === "sending" ? (
            <>
              <span aria-hidden className="size-4 animate-spin rounded-full border-2 border-paper/30 border-t-paper" />
              Sending message
            </>
          ) : (
            "Send message"
          )}
        </button>
      </div>

      <AnimatePresence>
        {notice ? (
          <motion.p
            role={status === "error" ? "alert" : "status"}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className={`mt-5 border-l-2 px-4 py-3 text-sm font-medium text-charcoal ${status === "error" ? "border-terra bg-terra/10" : "border-earth bg-paper/70"}`}
          >
            {notice}{" "}
            {status === "error" && notice.includes("LinkedIn") ? (
              <a href={site.links.linkedin} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                Open LinkedIn
              </a>
            ) : null}
          </motion.p>
        ) : null}
      </AnimatePresence>
    </form>
  );
}
