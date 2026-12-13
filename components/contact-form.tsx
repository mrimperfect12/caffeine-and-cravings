"use client";

import { useState } from "react";
import { MessageCircle, CheckCircle2, AlertCircle } from "lucide-react";
import { whatsappLink } from "@/lib/site";

type Errors = { name?: string; phone?: string; message?: string };

export default function ContactForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [topic, setTopic] = useState("Order enquiry");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  function validate(): Errors {
    const next: Errors = {};
    if (name.trim().length < 2) next.name = "Please enter your name.";
    if (!/^[+\d][\d\s-]{8,15}$/.test(phone.trim()))
      next.phone = "Enter a valid phone number, for example 98765 43210.";
    if (message.trim().length < 10) next.message = "Please write at least 10 characters.";
    return next;
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    const text = [
      "Hi Caffeine & Cravings!",
      "",
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      `Topic: ${topic}`,
      `Message: ${message.trim()}`,
    ].join("\n");
    window.open(whatsappLink(text), "_blank", "noopener,noreferrer");
    setSent(true);
  }

  const fieldClass =
    "w-full rounded-xl border border-espresso/15 bg-white/70 px-4 py-3 text-[14px] text-espresso placeholder:text-espresso/35 transition focus:border-caramel focus:outline-none focus:ring-2 focus:ring-caramel/25";

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="mb-1.5 block text-[11px] font-semibold uppercase tracking-label text-espresso/50">
            Your name
          </label>
          <input
            id="name"
            name="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
            placeholder="Ananya Sharma"
            className={fieldClass}
            autoComplete="name"
          />
          {errors.name && (
            <p id="name-error" className="mt-1.5 flex items-center gap-1 text-[11.5px] text-red-700">
              <AlertCircle className="h-3 w-3" aria-hidden /> {errors.name}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="phone" className="mb-1.5 block text-[11px] font-semibold uppercase tracking-label text-espresso/50">
            Phone
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            inputMode="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "phone-error" : undefined}
            placeholder="98765 43210"
            className={fieldClass}
            autoComplete="tel"
          />
          {errors.phone && (
            <p id="phone-error" className="mt-1.5 flex items-center gap-1 text-[11.5px] text-red-700">
              <AlertCircle className="h-3 w-3" aria-hidden /> {errors.phone}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="topic" className="mb-1.5 block text-[11px] font-semibold uppercase tracking-label text-espresso/50">
          What is this about?
        </label>
        <select
          id="topic"
          name="topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className={fieldClass}
        >
          <option>Order enquiry</option>
          <option>Table for a group</option>
          <option>Bulk or party order</option>
          <option>Feedback</option>
          <option>Something else</option>
        </select>
      </div>

      <div>
        <label htmlFor="message" className="mb-1.5 block text-[11px] font-semibold uppercase tracking-label text-espresso/50">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : "message-help"}
          placeholder="Tell us what you would like to order or ask."
          className={`${fieldClass} resize-none`}
        />
        {errors.message ? (
          <p id="message-error" className="mt-1.5 flex items-center gap-1 text-[11.5px] text-red-700">
            <AlertCircle className="h-3 w-3" aria-hidden /> {errors.message}
          </p>
        ) : (
          <p id="message-help" className="mt-1.5 text-[11px] text-espresso/40">
            Your message opens in WhatsApp, ready to send to the cafe.
          </p>
        )}
      </div>

      <button type="submit" className="btn-primary w-full sm:w-auto">
        <MessageCircle className="h-4 w-4" aria-hidden /> Send on WhatsApp
      </button>

      <div aria-live="polite">
        {sent && (
          <p className="flex items-start gap-2 rounded-xl bg-olive/10 p-3 text-[12.5px] leading-relaxed text-espresso/75">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-olive" aria-hidden />
            WhatsApp should now be open with your message. Press send there and the cafe will
            reply. If it did not open,{" "}
            <a
              href={whatsappLink("Hi Caffeine & Cravings! I have an enquiry.")}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-caramel underline-offset-2"
            >
              tap here
            </a>
            .
          </p>
        )}
      </div>
    </form>
  );
}
