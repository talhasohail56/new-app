"use client";

import Container from "@/components/ui/Container";

const productLinks = [
  { label: "How It Works", href: "#how-it-works" },
  { label: "Features", href: "#benefits" },
  { label: "Pricing", href: "#pricing" },
  { label: "Security", href: "#trust" },
];

const companyLinks = [
  { label: "About", href: "#" },
  { label: "Contact", href: "mailto:hello@apexvision.io" },
  { label: "Careers", href: "#" },
];

const legalLinks = [
  { label: "Privacy Policy", href: "#" },
  { label: "Terms of Service", href: "#" },
];

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.06] bg-[#08080C]">
      <Container>
        {/* Main footer grid */}
        <div className="grid gap-12 py-16 md:grid-cols-12 md:gap-8 md:py-20">
          {/* Brand column */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-600">
                <span className="text-xs font-black text-white">AV</span>
              </div>
              <span className="text-base font-extrabold tracking-tight text-primary">
                Apex Vision
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-body">
              Automated text-based systems that book appointments, respond to
              customers, and follow up — all without lifting a finger.
            </p>
            <a
              href="mailto:hello@apexvision.io"
              className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-violet-400 transition-colors hover:text-violet-300"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
              hello@apexvision.io
            </a>
          </div>

          {/* Product links */}
          <div className="md:col-span-2">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-muted">
              Product
            </h4>
            <nav className="mt-4 flex flex-col gap-3">
              {productLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-sm text-body transition-colors duration-200 hover:text-primary"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Company links */}
          <div className="md:col-span-2">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-muted">
              Company
            </h4>
            <nav className="mt-4 flex flex-col gap-3">
              {companyLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-sm text-body transition-colors duration-200 hover:text-primary"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Legal links */}
          <div className="md:col-span-3">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-muted">
              Legal
            </h4>
            <nav className="mt-4 flex flex-col gap-3">
              {legalLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-sm text-body transition-colors duration-200 hover:text-primary"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/[0.06] py-6 md:flex-row">
          <p className="text-xs text-muted">
            &copy; {new Date().getFullYear()} Apex Vision. All rights reserved.
          </p>
          <div className="flex items-center gap-1.5 text-xs text-muted">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-green-400" />
            </span>
            All systems operational
          </div>
        </div>
      </Container>
    </footer>
  );
}
