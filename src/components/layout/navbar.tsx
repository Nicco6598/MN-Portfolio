"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, Download, Github, X } from "lucide-react";
import { Link } from "@/i18n/routing";
import { useTranslations } from "next-intl";

export default function Navbar() {
  const t = useTranslations("Navbar");
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cvOpen, setCvOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const pathWithoutLocale = pathname?.replace(/^\/(it|en)/, "") || "/";

  const isActive = (href: string) => {
    if (href === "/") return pathWithoutLocale === "/";
    return pathWithoutLocale.startsWith(href);
  };

  const links = [
    { label: t("home"), href: "/" },
    { label: t("projects"), href: "/projects" },
    { label: "Audits", href: "/audits" },
    { label: t("contact"), href: "/contact" },
  ];

  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-50"
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 1.9, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="container">
        <div
          className="mt-5 flex items-center justify-between rounded-2xl px-5 py-3 transition-all duration-500"
          style={{
            background: scrolled
              ? "rgba(7,10,15,0.92)"
              : "rgba(7,10,15,0.6)",
            borderTop: scrolled
              ? "1px solid rgba(255,255,255,0.07)"
              : "1px solid rgba(255,255,255,0.04)",
            borderLeft: scrolled
              ? "1px solid rgba(255,255,255,0.07)"
              : "1px solid rgba(255,255,255,0.04)",
            borderRight: scrolled
              ? "1px solid rgba(255,255,255,0.07)"
              : "1px solid rgba(255,255,255,0.04)",
            borderBottom: scrolled
              ? "1px solid rgba(0,255,234,0.06)"
              : "1px solid rgba(255,255,255,0.04)",
          }}
        >
          {/* Logo */}
          <Link
            href="/"
            className="chain-line text-label text-frost hover:text-cyan transition-colors"
            aria-label="Marco Niccolini — Home"
          >
            MN
          </Link>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
            {links.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className="relative px-4 py-2 text-sm transition-colors"
                  style={{
                    color: active ? "#F0F4F8" : "#8892A4",
                    fontFamily: "var(--font-sans)",
                  }}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-lg"
                      style={{ background: "rgba(255,255,255,0.06)" }}
                      transition={{ type: "spring", stiffness: 400, damping: 40 }}
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right actions */}
          <div className="hidden items-center gap-2 lg:flex">
            <a
              href="https://github.com/Nicco6598"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-lg border border-white/8 px-3 py-2 text-xs text-ash transition hover:border-white/20 hover:text-frost"
              data-cursor="OPEN"
            >
              <Github className="h-3.5 w-3.5" />
              GitHub
            </a>

            {/* CV dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setCvOpen(true)}
              onMouseLeave={() => setCvOpen(false)}
            >
              <button
                className="flex items-center gap-2 rounded-lg border border-white/8 px-3 py-2 text-xs text-ash transition hover:border-white/20 hover:text-frost"
                aria-haspopup="menu"
                aria-expanded={cvOpen}
              >
                <Download className="h-3.5 w-3.5" />
                CV
              </button>
              <AnimatePresence>
                {cvOpen && (
                  <motion.div
                    className="absolute right-0 top-full pt-2"
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.15 }}
                  >
                    <div
                      className="rounded-xl p-1.5 min-w-[160px]"
                      style={{
                        background: "#0D1117",
                        border: "1px solid rgba(255,255,255,0.08)",
                      }}
                    >
                      {[
                        { label: t("cv_it"), file: "CV_Marco_Niccolini(IT).pdf" },
                        { label: t("cv_en"), file: "CV_Marco_Niccolini(EN).pdf" },
                      ].map(({ label, file }) => (
                        <a
                          key={file}
                          href={`/assets/cv/${file}`}
                          target="_blank"
                          download
                          className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs text-ash transition hover:bg-white/5 hover:text-frost"
                        >
                          <Download className="h-3 w-3" />
                          {label}
                        </a>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              href="/contact"
              className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium transition"
              style={{ background: "#00FFEA", color: "#070A0F" }}
              data-cursor="CONTACT"
            >
              Let&apos;s talk
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/8 text-ash lg:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <span className="flex flex-col gap-1">
                <span className="block h-px w-4 bg-current" />
                <span className="block h-px w-3 bg-current self-end" />
              </span>
            )}
          </button>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              className="mt-2 overflow-hidden rounded-2xl lg:hidden"
              style={{
                background: "#0D1117",
                border: "1px solid rgba(255,255,255,0.06)",
              }}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            >
              <nav className="flex flex-col p-4 gap-1">
                {links.map((link) => {
                  const active = isActive(link.href);
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className="rounded-lg px-4 py-3 text-sm transition"
                      style={{
                        background: active ? "rgba(255,255,255,0.06)" : "transparent",
                        color: active ? "#F0F4F8" : "#8892A4",
                      }}
                    >
                      {link.label}
                    </Link>
                  );
                })}
              </nav>
              <div className="border-t border-white/6 p-4 flex gap-2">
                <a
                  href="https://github.com/Nicco6598"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-lg border border-white/8 px-3 py-2 text-xs text-ash flex-1 justify-center"
                >
                  <Github className="h-3.5 w-3.5" /> GitHub
                </a>
                <a
                  href="/assets/cv/CV_Marco_Niccolini(EN).pdf"
                  target="_blank"
                  download
                  className="flex items-center gap-2 rounded-lg border border-white/8 px-3 py-2 text-xs text-ash flex-1 justify-center"
                >
                  <Download className="h-3.5 w-3.5" /> CV
                </a>
                <Link
                  href="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-1 rounded-lg px-3 py-2 text-xs font-medium flex-1 justify-center"
                  style={{ background: "#00FFEA", color: "#070A0F" }}
                >
                  Talk <ArrowUpRight className="h-3 w-3" />
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}
