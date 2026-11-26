"use client";

import React, { useState, useEffect } from "react";
import { X, CheckCircle2, Phone } from "lucide-react";

interface EstimateModalProps {
  open: boolean;
  mode: "appointment" | "estimate";
  onClose: () => void;
}

export function EstimateModal({ open, mode, onClose }: EstimateModalProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState("Drain Cleaning");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    setName("");
    setPhone("");
    setEmail("");
    setMessage("");
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        className="fixed inset-0 bg-[#121212]/60"
        onClick={handleResetAndClose}
      />

      <div className="relative z-10 w-full max-w-[560px] bg-white rounded-[10px] overflow-hidden shadow-2xl">
        {/* Teal Header Bar */}
        <div className="bg-[#0b5d6a] px-6 sm:px-8 py-6 flex items-start justify-between gap-4">
          <div>
            <span className="font-space text-[14px] text-[#f4bd14] uppercase tracking-wider block mb-1">
              Carter Plumbing
            </span>
            <h4 id="modal-title" className="text-white m-0 text-[24px] sm:text-[26px]">
              {mode === "estimate"
                ? "Request a Free Estimate"
                : "Book an Appointment"}
            </h4>
          </div>
          <button
            type="button"
            onClick={handleResetAndClose}
            aria-label="Close dialog"
            className="text-white/80 hover:text-[#f4bd14] transition-colors p-1 cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8">
          {submitted ? (
            <div className="text-center py-6">
              <CheckCircle2 className="w-14 h-14 text-[#0b5d6a] mx-auto mb-4" />
              <h4 className="text-[#121212] mb-2">Request Received!</h4>
              <p className="text-[#121212] mb-6">
                Thank you, <strong>{name}</strong>. A Carter Plumbing
                specialist will reach out shortly to confirm your{" "}
                {mode === "estimate" ? "free estimate" : "appointment"}.
              </p>
              <button
                type="button"
                onClick={handleResetAndClose}
                className="primary-button"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-dm text-[14px] font-medium text-[#121212] mb-1.5">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="John Smith"
                    className="w-full h-[46px] px-3.5 rounded-[8px] border border-[#e9e9e9] bg-[#f6f5f8] font-dm text-[15px] text-[#121212] outline-none focus:border-[#0b5d6a]"
                  />
                </div>
                <div>
                  <label className="block font-dm text-[14px] font-medium text-[#121212] mb-1.5">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="(307) 555-0199"
                    className="w-full h-[46px] px-3.5 rounded-[8px] border border-[#e9e9e9] bg-[#f6f5f8] font-dm text-[15px] text-[#121212] outline-none focus:border-[#0b5d6a]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-dm text-[14px] font-medium text-[#121212] mb-1.5">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full h-[46px] px-3.5 rounded-[8px] border border-[#e9e9e9] bg-[#f6f5f8] font-dm text-[15px] text-[#121212] outline-none focus:border-[#0b5d6a]"
                  />
                </div>
                <div>
                  <label className="block font-dm text-[14px] font-medium text-[#121212] mb-1.5">
                    Service Needed
                  </label>
                  <select
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full h-[46px] px-3.5 rounded-[8px] border border-[#e9e9e9] bg-[#f6f5f8] font-dm text-[15px] text-[#121212] outline-none focus:border-[#0b5d6a]"
                  >
                    <option>Drain Cleaning</option>
                    <option>Fixing Pipes</option>
                    <option>Emergency Plumber (24/7)</option>
                    <option>Water Heater Repair &amp; Installation</option>
                    <option>Sewer &amp; Water Line Service</option>
                    <option>Remodeling &amp; Fixture Replacement</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-dm text-[14px] font-medium text-[#121212] mb-1.5">
                  Project Details
                </label>
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Briefly describe your plumbing issue or project..."
                  className="w-full p-3.5 rounded-[8px] border border-[#e9e9e9] bg-[#f6f5f8] font-dm text-[15px] text-[#121212] outline-none focus:border-[#0b5d6a] resize-none"
                />
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
                <a
                  href="tel:3070990009"
                  className="inline-flex items-center gap-2 font-space font-bold text-[15px] text-[#0b5d6a] hover:text-[#f4bd14] transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  (307) 099-0009
                </a>
                <button type="submit" className="primary-button w-full sm:w-auto">
                  {mode === "estimate" ? "Request Free Estimate" : "Submit Request"}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
