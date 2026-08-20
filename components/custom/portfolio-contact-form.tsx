"use client";

import { useRef, useState } from "react";
import GlassCard from "./glass-card";
import { sendEmail } from "@/lib/send";

const inputClasses =
  "rounded-lg border border-white/[0.15] bg-white/[0.03] px-3.5 py-3 font-[inherit] text-[15px] text-[#f5f5f7]";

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
          <label htmlFor="name" className="text-[13px] font-medium" style={{ color: "rgba(245,245,247,0.7)" }}>
            Full name
          </label>
          <input id="name" name="name" placeholder="John Doe" required className={inputClasses} />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="email" className="text-[13px] font-medium" style={{ color: "rgba(245,245,247,0.7)" }}>
            Email address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="you@email.com"
            required
            className={inputClasses}
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="message" className="text-[13px] font-medium" style={{ color: "rgba(245,245,247,0.7)" }}>
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            placeholder="Let's talk about..."
            required
            className={`${inputClasses} resize-y`}
          />
        </div>
        <button
          type="submit"
          disabled={isSending}
          className="rounded-lg px-6 py-3.5 text-[15px] font-bold text-[#0a0b0e] transition-transform duration-200 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
          style={{ background: "linear-gradient(135deg, #7c6cf6, #6a5af0)" }}
        >
          {isSending ? "Sending..." : "Send message"}
        </button>
        {status && (
          <p className="text-[13px]" style={{ color: isError ? "#ff8a8a" : "#c9c2ff" }}>
            {status}
          </p>
        )}
      </form>
    </GlassCard>
  );
}
