"use client";

import { motion } from "framer-motion";

/* ── Text conversation (the product in action) ── */
const conversation = [
  { from: "customer", text: "Hi, do you have any openings this Thursday?" },
  { from: "auto", text: "Hi! Yes — we have slots at 10 AM, 1 PM, and 3 PM on Thursday. Would you like to book one?" },
  { from: "customer", text: "1 PM works" },
  { from: "auto", text: "Done! You're booked for Thu, Feb 20 at 1:00 PM. You'll get a reminder 1 hour before." },
];

/* ── Floating notification toasts ── */
const toasts = [
  {
    label: "Auto-responded",
    time: "1.2s",
    icon: (
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
        <path d="M10 6A4 4 0 1 1 2 6a4 4 0 0 1 8 0z" stroke="#A78BFA" strokeWidth="1.2" />
        <path d="M6 4v2l1.5 1" stroke="#A78BFA" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    ),
    position: "top-right" as const,
  },
  {
    label: "Appointment booked",
    time: "Thu 1 PM",
    icon: (
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
        <rect x="1.5" y="2" width="9" height="8" rx="1.5" stroke="#34D399" strokeWidth="1.2" />
        <path d="M1.5 4.5h9" stroke="#34D399" strokeWidth="1.2" />
        <path d="M4 1v2M8 1v2" stroke="#34D399" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    ),
    position: "bottom-right" as const,
  },
  {
    label: "Reminder queued",
    time: "in 1 hour",
    icon: (
      <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
        <path d="M6 1.5a3 3 0 0 1 3 3c0 1.5-.75 2.25-1.5 3h-3C3.75 6.75 3 6 3 4.5a3 3 0 0 1 3-3z" stroke="#FBBF24" strokeWidth="1.2" />
        <path d="M4.5 9h3" stroke="#FBBF24" strokeWidth="1.2" strokeLinecap="round" />
      </svg>
    ),
    position: "bottom-left" as const,
  },
];

const toastPositions = {
  "top-right": "hidden md:flex -top-3 -right-16",
  "bottom-right": "hidden md:flex bottom-16 -right-14",
  "bottom-left": "hidden md:flex bottom-4 -left-14",
};

export default function AutomationDashboard() {
  return (
    <div className="relative w-full max-w-[380px]">
      {/* Glow */}
      <div className="absolute -inset-20 rounded-full bg-violet-600/10 blur-[100px]" />
      <div className="absolute -inset-10 rounded-full bg-violet-500/5 blur-[50px]" />

      {/* ── Main conversation card ── */}
      <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0C0C12] shadow-2xl shadow-black/50">
        {/* Header */}
        <div className="flex items-center gap-3 border-b border-white/[0.06] px-5 py-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-violet-600/20">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#A78BFA" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
          </div>
          <div className="flex-1">
            <p className="text-[13px] font-semibold text-primary">New Customer Inquiry</p>
            <p className="text-[10px] text-muted">Automation handling this conversation</p>
          </div>
          <div className="flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-1">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
            </span>
            <span className="text-[10px] font-medium text-emerald-400">Auto</span>
          </div>
        </div>

        {/* Messages */}
        <div className="space-y-3 px-4 py-4">
          {conversation.map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                delay: 0.6 + i * 0.45,
                duration: 0.5,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`flex ${msg.from === "customer" ? "justify-start" : "justify-end"}`}
            >
              <div
                className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[12px] leading-[1.6] ${
                  msg.from === "customer"
                    ? "rounded-bl-md bg-white/[0.06] text-body"
                    : "rounded-br-md bg-violet-600/20 text-primary"
                }`}
              >
                {msg.from === "auto" && (
                  <span className="mb-0.5 flex items-center gap-1 text-[9px] font-semibold uppercase tracking-wider text-violet-400">
                    <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                      <path d="M1 4l2 2 4-4" stroke="#A78BFA" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    Auto-reply
                  </span>
                )}
                {msg.text}
              </div>
            </motion.div>
          ))}

          {/* Typing indicator for next auto-reply */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.6, duration: 0.4 }}
            className="flex justify-end"
          >
            <div className="flex items-center gap-1 rounded-2xl rounded-br-md bg-violet-600/10 px-4 py-3">
              <motion.span
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 1.2, repeat: Infinity, delay: 0 }}
                className="h-1.5 w-1.5 rounded-full bg-violet-400"
              />
              <motion.span
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 1.2, repeat: Infinity, delay: 0.2 }}
                className="h-1.5 w-1.5 rounded-full bg-violet-400"
              />
              <motion.span
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 1.2, repeat: Infinity, delay: 0.4 }}
                className="h-1.5 w-1.5 rounded-full bg-violet-400"
              />
            </div>
          </motion.div>
        </div>

        {/* Bottom status bar */}
        <div className="border-t border-white/[0.06] px-4 py-2.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M6 1v10M1 6h10" stroke="#6B6B80" strokeWidth="1.2" strokeLinecap="round" />
              </svg>
              <span className="text-[11px] text-muted">Handled automatically</span>
            </div>
            <span className="text-[10px] font-semibold text-violet-400">No manual input needed</span>
          </div>
        </div>
      </div>

      {/* ── Floating notification toasts ── */}
      {toasts.map((toast, i) => (
        <motion.div
          key={toast.label}
          initial={{ opacity: 0, y: 8, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{
            delay: 1.2 + i * 0.6,
            duration: 0.5,
            ease: [0.16, 1, 0.3, 1],
          }}
          className={`absolute z-20 ${toastPositions[toast.position]}`}
        >
          <div className="flex items-center gap-2 rounded-xl border border-white/[0.08] bg-[#111118]/90 px-3 py-2 shadow-lg shadow-black/30 backdrop-blur-md">
            <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-white/[0.05]">
              {toast.icon}
            </div>
            <div>
              <p className="text-[11px] font-medium text-primary">{toast.label}</p>
              <p className="text-[9px] text-muted">{toast.time}</p>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
