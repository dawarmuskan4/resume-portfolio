"use client";

import { useRef, useState } from "react";
import GlassCard from "./glass-card";

const inputClasses =
  "rounded-lg border border-white/[0.15] bg-white/[0.03] px-3.5 py-3 font-[inherit] text-[15px] text-[#f5f5f7]";

export default function PortfolioContactForm() {
  const [status, setStatus] = useState("");
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("Message sent — thanks! I'll get back to you soon.");
    clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => setStatus(""), 4500);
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
          className="rounded-lg px-6 py-3.5 text-[15px] font-bold text-[#0a0b0e] transition-transform duration-200 hover:-translate-y-0.5"
          style={{ background: "linear-gradient(135deg, #7c6cf6, #6a5af0)" }}
        >
          Send message
        </button>
        {status && (
          <p className="text-[13px]" style={{ color: "#c9c2ff" }}>
            {status}
          </p>
        )}
      </form>
    </GlassCard>
  );
}
