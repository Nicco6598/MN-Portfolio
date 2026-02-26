import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";

const socials = [
  { label: "GitHub", href: "https://github.com/Nicco6598" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/marconiccolini-/" },
];

const navLinks = [
  { label: "Projects", href: "/projects" },
  { label: "Audits", href: "/audits" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  const t = useTranslations("Footer");

  return (
    <footer
      className="mt-24"
      style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
    >
      <div className="container py-12">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr_auto]">
          {/* Brand */}
          <div className="space-y-4">
            <p className="text-label text-frost">{t("name")}</p>
            <p
              className="text-2xl font-semibold text-frost max-w-xs"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {t("tagline")}
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-medium transition hover:opacity-90"
              style={{ background: "#00FFEA", color: "#070A0F" }}
            >
              {t("book_call")} <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Nav */}
          <div className="space-y-4">
            <p className="text-label text-ash/40">NAVIGATION</p>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-ash hover:text-frost transition chain-line"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Socials + copy */}
          <div className="space-y-4">
            <p className="text-label text-ash/40">SOCIAL</p>
            <div className="flex flex-col gap-2">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-ash hover:text-frost transition chain-line"
                >
                  {s.label}
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-50" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="mt-10 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
          style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}
        >
          <p className="text-label text-ash/30">
            © {new Date().getFullYear()} · {t("copyright")}
          </p>
          <p
            className="text-label text-ash/20"
            style={{ fontFamily: "var(--font-mono)" }}
          >
            v2.2.0 · CHAIN_STATE
          </p>
        </div>
      </div>
    </footer>
  );
}
