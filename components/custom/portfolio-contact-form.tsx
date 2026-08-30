"use client";

import { useRef, useState } from "react";
import GlassCard from "./glass-card";
import { sendEmail } from "@/lib/send";

const inputClasses = "rounded-lg px-3.5 py-3 font-[inherit] text-[15px]";
const inputStyle = {
  border: "1px solid var(--portfolio-surface-border)",
  background: "var(--portfolio-bg)",
  color: "var(--portfolio-fg)",
};

export default function PortfolioContactForm() {
  const [status, setStatus] = useState("");
  const [isError, setIsError] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    setIsSending(true);
    clearTimeout(timeoutRef.current);

    try {
      const result = await sendEmail(formData, {});
      if (result.success) {
        setIsError(false);
        setStatus("Message sent — thanks! I'll get back to you soon.");
        form.reset();
      } else {
        setIsError(true);
        setStatus(result.error || "Something went wrong — please try again.");
      }
    } catch {
      setIsError(true);
      setStatus("Something went wrong — please try again.");
    } finally {
      setIsSending(false);
      timeoutRef.current = setTimeout(() => setStatus(""), 4500);
    }
  };

  return (
    <GlassCard className="p-[30px]">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4.5">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="name" className="text-[13px] font-medium" style={{ color: "var(--portfolio-muted)" }}>
            Full name
          </label>
          <input id="name" name="name" placeholder="John Doe" required className={inputClasses} style={inputStyle} />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="email" className="text-[13px] font-medium" style={{ color: "var(--portfolio-muted)" }}>
            Email address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="you@email.com"
            required
            className={inputClasses}
            style={inputStyle}
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="message" className="text-[13px] font-medium" style={{ color: "var(--portfolio-muted)" }}>
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            placeholder="Let's talk about..."
            required
            className={`${inputClasses} resize-y`}
            style={inputStyle}
          />
        </div>
        <button
          type="submit"
          disabled={isSending}
          className="rounded-full px-6 py-3.5 text-[15px] font-bold transition-transform duration-200 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
          style={{ background: "var(--portfolio-accent)", color: "var(--portfolio-bg)" }}
        >
          {isSending ? "Sending..." : "Send message"}
        </button>
        {status && (
          <p className="text-[13px]" style={{ color: isError ? "#c0392b" : "var(--portfolio-accent)" }}>
            {status}
          </p>
        )}
      </form>
    </GlassCard>
  );
}
