"use client";

import { motion } from "framer-motion";

const messages = [
  { from: "assistant", text: "📋 Automation Report — Today\n\n✅ 12 inquiries auto-responded\n✅ 5 appointments booked\n✅ 3 reminders sent\n✅ 2 follow-ups triggered" },
  { from: "user", text: "Book Mrs. Davis for Thursday 2pm" },
  {
    from: "assistant",
    text: "Done. Appointment booked:\n\n📅 Thu, Feb 20 at 2:00 PM\n👤 Mrs. Davis\n\nConfirmation sent. Reminder auto-scheduled for 1 hour before.",
  },
  { from: "user", text: "Perfect" },
];

export default function PhoneMockup() {
  return (
    <div className="relative">
      {/* Glow behind phone — dramatic on dark bg */}
      <div className="absolute -inset-20 rounded-full bg-violet-600/15 blur-[100px]" />
      <div className="absolute -inset-10 rounded-full bg-violet-500/10 blur-[60px]" />

      {/* Phone shell */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="relative w-[320px] overflow-hidden rounded-[3rem] border border-white/[0.1] bg-[#1C1C1E] shadow-2xl shadow-black/50"
      >
        {/* Screen */}
        <div className="overflow-hidden rounded-[2.75rem] bg-[#F8F8FA]">
          {/* Dynamic Island */}
          <div className="relative flex justify-center bg-[#F8F8FA] pb-1 pt-3">
            <div className="h-[26px] w-[90px] rounded-full bg-[#1C1C1E]" />
          </div>

          {/* Status bar */}
          <div className="flex items-center justify-between px-7 pb-1.5 pt-0.5">
            <span className="text-[11px] font-semibold text-[#1C1C1E]">9:41</span>
            <div className="flex items-center gap-[3px]">
              <svg width="15" height="11" viewBox="0 0 15 11" fill="none">
                <rect x="0" y="5.5" width="2.5" height="5.5" rx="0.75" fill="#1C1C1E" />
                <rect x="4" y="3.5" width="2.5" height="7.5" rx="0.75" fill="#1C1C1E" />
                <rect x="8" y="1.5" width="2.5" height="9.5" rx="0.75" fill="#1C1C1E" />
                <rect x="12" y="0" width="2.5" height="11" rx="0.75" fill="#1C1C1E" opacity="0.25" />
              </svg>
              <svg width="14" height="11" viewBox="0 0 14 11" fill="none">
                <path d="M1.5 3.5C3.5 1.5 6 0.5 7 0.5s3.5 1 5.5 3" stroke="#1C1C1E" strokeWidth="1.2" strokeLinecap="round" fill="none" />
                <path d="M3.5 5.5C4.8 4.2 6 3.5 7 3.5s2.2.7 3.5 2" stroke="#1C1C1E" strokeWidth="1.2" strokeLinecap="round" fill="none" />
                <circle cx="7" cy="8.5" r="1.5" fill="#1C1C1E" />
              </svg>
              <svg width="22" height="11" viewBox="0 0 22 11" fill="none">
                <rect x="0.5" y="0.5" width="18" height="10" rx="2" stroke="#1C1C1E" strokeWidth="1" fill="none" />
                <rect x="2" y="2" width="12" height="7" rx="1" fill="#1C1C1E" />
                <rect x="19.5" y="3" width="2" height="5" rx="1" fill="#1C1C1E" opacity="0.3" />
              </svg>
            </div>
          </div>

          {/* Chat header */}
          <div className="border-b border-black/5 px-4 pb-2.5 pt-1">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-violet-600">
                <span className="text-[11px] font-bold text-white">AV</span>
              </div>
              <div>
                <p className="text-[13px] font-semibold text-[#1C1C1E]">Apex Vision</p>
                <div className="flex items-center gap-1">
                  <div className="h-1.5 w-1.5 rounded-full bg-green-500" />
                  <p className="text-[10px] text-[#8E8E93]">Active now</p>
                </div>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="space-y-2.5 px-3 py-3" style={{ minHeight: "340px" }}>
            {messages.map((msg, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: 0.6 + i * 0.35,
                  duration: 0.5,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`flex ${msg.from === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[82%] px-3.5 py-2.5 text-[12px] leading-[1.55] ${
                    msg.from === "user"
                      ? "rounded-[18px] rounded-br-[6px] bg-violet-600 text-white"
                      : "rounded-[18px] rounded-bl-[6px] bg-white text-[#1C1C1E] shadow-[0_1px_3px_rgba(0,0,0,0.06)]"
                  }`}
                  style={{ whiteSpace: "pre-line" }}
                >
                  {msg.text}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Input */}
          <div className="border-t border-black/5 bg-white px-3 py-2.5">
            <div className="flex items-center gap-2">
              <div className="flex-1 rounded-full border border-black/8 bg-[#F2F2F7] px-4 py-2">
                <span className="text-[12px] text-[#8E8E93]">Text Message</span>
              </div>
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-violet-600">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M2 7h10M8 3l4 4-4 4" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            </div>
          </div>

          {/* Home indicator */}
          <div className="flex justify-center py-2">
            <div className="h-[5px] w-[120px] rounded-full bg-black/15" />
          </div>
        </div>
      </motion.div>
    </div>
  );
}
