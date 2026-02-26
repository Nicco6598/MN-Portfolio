"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useInView, useMotionValue, useSpring } from "motion/react";
import { ArrowUpRight, ExternalLink, Github, Shield } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { featuredProjects, projects } from "@/data/projects";
import SkillTree from "./skill-tree";
import ChainParticles from "@/components/layout/chain-particles";
import dynamic from "next/dynamic";
import profilePortrait from "../../../public/images/profile.webp";

// ─── Utils ────────────────────────────────────────────────────────────────────

const getExperienceYears = (startDate: Date) => {
  const diff = Date.now() - startDate.getTime();
  const years = diff / (1000 * 60 * 60 * 24 * 365.25);
  if (years < 1) return "<1";
  return years % 1 === 0 ? years.toFixed(0) : years.toFixed(1);
};

const experienceYears = getExperienceYears(new Date("2023-08-01"));
const trackedProjects = projects.length + 1;

// ─── Counter animation ────────────────────────────────────────────────────────

function AnimatedNumber({ value, suffix = "" }: { value: string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [display, setDisplay] = useState("0");
  const numVal = parseFloat(value);

  useEffect(() => {
    if (!inView || isNaN(numVal)) {
      setDisplay(value);
      return;
    }
    const duration = 1200;
    const steps = 50;
    const stepTime = duration / steps;
    let step = 0;

    const interval = setInterval(() => {
      step++;
      const progress = step / steps;
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = numVal * eased;
      setDisplay(
        Number.isInteger(numVal) ? Math.round(current).toString() : current.toFixed(1)
      );
      if (step >= steps) {
        clearInterval(interval);
        setDisplay(value);
      }
    }, stepTime);

    return () => clearInterval(interval);
  }, [inView, numVal, value]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

// ─── Block label ──────────────────────────────────────────────────────────────

function BlockLabel({ n, label }: { n: string; label: string }) {
  return (
    <div className="flex items-center gap-3 mb-10 md:mb-14">
      <span
        className="text-label"
        style={{ color: "#00FFEA", fontFamily: "var(--font-mono)" }}
      >
        {n}
      </span>
      <span className="h-px flex-1 max-w-[40px]" style={{ background: "rgba(0,255,234,0.3)" }} />
      <span className="text-label text-ash/50">{label}</span>
    </div>
  );
}

// ─── HERO ─────────────────────────────────────────────────────────────────────

function Hero() {
  const t = useTranslations("HomePage");
  const words = ["bold", "digital", "experiences", "and", "decentralized", "infrastructures."];

  return (
    <section className="relative min-h-screen flex flex-col justify-center pb-20">
      {/* Particles bg */}
      <ChainParticles />

      <div className="container relative z-10 pt-24">
        <div className="max-w-5xl">
        {/* Status badge */}
        <motion.div
          className="flex items-center gap-2 mb-10"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 2.1 }}
        >
          <span
            className="h-2 w-2 rounded-full animate-pulse"
            style={{ background: "#00FFEA" }}
          />
          <span
            className="text-label"
            style={{ color: "#8892A4", fontFamily: "var(--font-mono)" }}
          >
            {t("available_for")}
          </span>
          <span
            className="text-label animate-blink"
            style={{ color: "#00FFEA", fontFamily: "var(--font-mono)" }}
          >
            _
          </span>
        </motion.div>

        {/* Kinetic headline */}
        <h1 className="text-display text-frost mb-10" style={{ fontFamily: "var(--font-display)" }}>
          <motion.span
            className="block"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 2.0, ease: [0.16, 1, 0.3, 1] }}
          >
            Building
          </motion.span>
          <motion.span
            className="block"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 2.15, ease: [0.16, 1, 0.3, 1] }}
            style={{
              WebkitTextStroke: "1px rgba(240,244,248,0.3)",
              color: "transparent",
            }}
          >
            {words[0]} {words[1]}
          </motion.span>
          <motion.span
            className="block text-gradient-brand"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 2.3, ease: [0.16, 1, 0.3, 1] }}
          >
            experiences.
          </motion.span>
        </h1>

        {/* Sub */}
        <motion.p
          className="max-w-xl text-lg text-ash mb-12 leading-relaxed"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 2.5 }}
        >
          {t("subtitle")}
        </motion.p>

        {/* CTAs */}
        <motion.div
          className="flex flex-wrap gap-4 mb-16"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 2.6 }}
        >
          <Link
            href="/projects"
            className="flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold transition"
            style={{ background: "#00FFEA", color: "#070A0F" }}
            data-cursor="VIEW"
          >
            {t("cta_projects")}
            <ArrowUpRight className="h-4 w-4" />
          </Link>
          <Link
            href="/contact"
            className="flex items-center gap-2 rounded-xl border px-6 py-3 text-sm font-medium transition hover:border-white/20"
            style={{ borderColor: "rgba(255,255,255,0.1)", color: "#8892A4" }}
            data-cursor="CONTACT"
          >
            {t("cta_contact")}
          </Link>
        </motion.div>

        {/* Stats row */}
        <motion.div
          className="grid grid-cols-3 gap-6 max-w-lg"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 2.7 }}
        >
          {[
            { value: String(trackedProjects), label: "Projects shipped" },
            { value: "7", label: "Audits completed" },
            { value: experienceYears, label: "Years experience", suffix: "y" },
          ].map(({ value, label, suffix }) => (
            <div key={label}>
              <div
                className="text-number"
                style={{ fontFamily: "var(--font-mono)", color: "#F0F4F8" }}
              >
                <AnimatedNumber value={value} suffix={suffix} />
              </div>
              <div className="text-label text-ash/50 mt-1">{label}</div>
            </div>
          ))}
        </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 3.2 }}
        aria-hidden="true"
      >
        <span className="text-label text-ash/30">SCROLL</span>
        <div className="h-10 w-px overflow-hidden" style={{ background: "rgba(255,255,255,0.06)" }}>
          <motion.div
            className="h-4 w-full"
            style={{ background: "linear-gradient(to bottom, #00FFEA, transparent)" }}
            animate={{ y: ["-100%", "250%"] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "linear" }}
          />
        </div>
      </motion.div>
    </section>
  );
}

// ─── Selected Work ─────────────────────────────────────────────────────────────

function WorkCard({ project, index, locale }: {
  project: typeof featuredProjects[0];
  index: number;
  locale: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [hovered, setHovered] = useState(false);

  const title = locale === "en" && project.titleEn ? project.titleEn : project.title;
  const desc = locale === "en" && project.shortDescriptionEn
    ? project.shortDescriptionEn
    : project.shortDescription;

  // Code snippet per progetto
  const snippets: Record<number, string> = {
    1: `function mintNFT(uint256 _tokenId) public payable {\n  require(msg.value >= MINT_PRICE);\n  _safeMint(msg.sender, _tokenId);\n}`,
    2: `function requestRandomWords() external {\n  COORDINATOR.requestRandomWords(\n    keyHash, s_subscriptionId, 3, 200000, 1\n  );\n}`,
    3: `function bookTrip(uint _id) external payable {\n  require(msg.value == packages[_id].price);\n  bookings[msg.sender].push(_id);\n}`,
    4: `function propose(string memory _desc) external {\n  require(shares[msg.sender] > 0);\n  proposals.push(Proposal(_desc, 0));\n}`,
    5: `// Mobile-first menu component\nconst MenuSection = ({ items }) => (\n  items.map(i => <MenuItem key={i.id} {...i} />)\n)`,
    6: `// Railway corp site\nconst ServiceCard = ({ title, icon }) => (\n  <article className="service-card">\n    {icon}<h3>{title}</h3>\n  </article>\n)`,
    7: `function createMarket(string memory _q) external {\n  markets[marketCount++] = Market({\n    question: _q, resolved: false\n  });\n}`,
    8: `const FragranceCard = ({ fragrance }) => {\n  const { name, notes, accord } = fragrance;\n  return <ReviewCard notes={notes} />;\n}`,
  };

  return (
    <motion.article
      ref={ref}
      className="group relative"
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <Link href={`/projects/${project.id}`} data-cursor="VIEW">
        {/* Card */}
        <div
          className="rounded-2xl overflow-hidden transition-all duration-500"
          style={{
            background: "#0F1115",
            border: hovered
              ? "1px solid rgba(0,255,234,0.3)"
              : "1px solid rgba(255,255,255,0.06)",
            transform: hovered ? "translateY(-4px)" : "translateY(0)",
          }}
        >
          {/* Image area */}
          <div className="relative aspect-[16/9] overflow-hidden bg-void">
            <Image
              src={project.imageUrl}
              alt={title}
              width={600}
              height={338}
              className="h-full w-full object-contain p-6 transition-transform duration-700"
              style={{ transform: hovered ? "scale(1.04)" : "scale(1)" }}
              loading={index === 0 ? "eager" : "lazy"}
            />

            {/* Code snippet overlay on hover */}
            <div
              className="absolute inset-0 p-5 flex flex-col justify-end transition-opacity duration-300"
              style={{
                background: "linear-gradient(to top, rgba(7,10,15,0.96) 40%, transparent)",
                opacity: hovered ? 1 : 0,
              }}
            >
              <pre
                className="text-[10px] leading-relaxed overflow-hidden"
                style={{
                  fontFamily: "var(--font-mono)",
                  color: "rgba(0,255,234,0.75)",
                  maxHeight: "5rem",
                }}
              >
                {snippets[project.id] || "// contract deployed"}
              </pre>
            </div>

            {/* Year / type badges */}
            <div className="absolute top-3 left-3 flex gap-2">
              <span className="tag">{project.year}</span>
              {project.status && (
                <span className="tag" style={{ color: "#00FFEA", borderColor: "rgba(0,255,234,0.25)" }}>
                  {project.status === "In Sviluppo" ? "In Dev" : project.status}
                </span>
              )}
            </div>
          </div>

          {/* Content */}
          <div className="p-5">
            <div className="flex items-start justify-between gap-4 mb-3">
              <h2
                className="text-base font-semibold transition-colors duration-200"
                style={{
                  color: hovered ? "#00FFEA" : "#F0F4F8",
                  fontFamily: "var(--font-sans)",
                }}
              >
                {title}
              </h2>
              <ArrowUpRight
                className="h-4 w-4 flex-shrink-0 transition-transform duration-200"
                style={{
                  color: hovered ? "#00FFEA" : "#4A5568",
                  transform: hovered ? "translate(2px,-2px)" : "translate(0,0)",
                }}
              />
            </div>

            <p className="text-sm text-ash/70 leading-relaxed mb-4 line-clamp-2">{desc}</p>

            {/* Tags */}
            <div className="flex flex-wrap gap-1.5">
              {project.languages.slice(0, 4).map((lang) => (
                <span key={lang} className="tag">
                  {lang}
                </span>
              ))}
              {project.languages.length > 4 && (
                <span className="tag text-ash/40">+{project.languages.length - 4}</span>
              )}
            </div>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}

function SelectedWork() {
  const t = useTranslations("HomePage");
  const locale = useLocale();

  return (
    <section className="container space-y-10">
      <BlockLabel n="002" label={t("projects_label").toUpperCase()} />

      <div className="flex items-end justify-between mb-8">
        <h2
          className="text-display-md text-frost"
          style={{ fontFamily: "var(--font-display)" }}
        >
          {t("projects_title")}
        </h2>
        <Link
          href="/projects"
          className="hidden md:flex items-center gap-2 text-sm text-ash hover:text-cyan transition-colors chain-line"
          data-cursor="ALL"
        >
          View all {trackedProjects}
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {featuredProjects.map((p, i) => (
          <WorkCard key={p.id} project={p} index={i} locale={locale} />
        ))}
      </div>

      <div className="flex justify-center mt-8 md:hidden">
        <Link
          href="/projects"
          className="flex items-center gap-2 rounded-xl border border-white/8 px-6 py-3 text-sm text-ash hover:border-white/20 hover:text-frost transition"
        >
          All {trackedProjects} projects <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}

// ─── About / Process (scroll narrative) ──────────────────────────────────────

function AboutNarrative() {
  const t = useTranslations("HomePage");
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const highlights = [
    t("profile.highlights.0"),
    t("profile.highlights.1"),
    t("profile.highlights.2"),
  ];

  return (
    <section ref={ref} className="container">
      <BlockLabel n="003" label={t("profile_title").toUpperCase()} />

      <div className="grid gap-16 lg:grid-cols-[1fr_1fr] items-start">
        {/* Left — photo + name glitch */}
        <div className="relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <div
              className="rounded-2xl overflow-hidden"
              style={{ border: "1px solid rgba(255,255,255,0.06)" }}
            >
              <Image
                src={profilePortrait}
                alt="Marco Niccolini"
                width={560}
                height={640}
                quality={85}
                placeholder="blur"
                sizes="(min-width:1024px) 480px, 90vw"
                className="w-full object-cover object-top"
                style={{ maxHeight: "520px" }}
              />
            </div>

            {/* Name overlay */}
            <div className="mt-5 flex items-center justify-between">
              <div>
                <p
                  className="text-label text-ash/40"
                  style={{ fontFamily: "var(--font-mono)" }}
                >
                  0x4d61726b6f — MILAN, IT
                </p>
                <p className="text-frost font-semibold mt-1">Marco Niccolini</p>
              </div>
              <div className="text-right">
                <p className="text-label text-ash/40">STATUS</p>
                <p className="text-sm" style={{ color: "#00FFEA" }}>
                  Available
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right — narrative text */}
        <div className="space-y-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            <p className="text-lg text-ash leading-relaxed">
              {t("profile.description")}
            </p>

            <div className="space-y-3">
              {highlights.map((item, i) => (
                <motion.div
                  key={i}
                  className="flex items-start gap-4 py-4"
                  style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}
                  initial={{ opacity: 0, x: -16 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                >
                  <span
                    className="mt-1 flex-shrink-0 text-label"
                    style={{
                      color: "#00FFEA",
                      fontFamily: "var(--font-mono)",
                    }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="text-frost text-sm leading-relaxed">{item}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Soft skills + languages */}
          <motion.div
            className="grid grid-cols-2 gap-6"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <div>
              <p className="text-label text-ash/50 mb-3">{t("soft_skills").toUpperCase()}</p>
              <div className="flex flex-col gap-2">
                {[
                  t("profile.soft_skills_list.0"),
                  t("profile.soft_skills_list.1"),
                  t("profile.soft_skills_list.2"),
                ].map((s) => (
                  <span key={s} className="text-sm text-frost py-2" style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                    {s}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <p className="text-label text-ash/50 mb-3">{t("languages").toUpperCase()}</p>
              <div className="flex flex-col gap-2">
                {[
                  t("profile.languages_list.0"),
                  t("profile.languages_list.1"),
                ].map((l) => (
                  <span key={l} className="text-sm text-frost py-2" style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                    {l}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ─── Experience ──────────────────────────────────────────────────────────────

function ExperienceSection() {
  const t = useTranslations("HomePage");
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const items = [
    {
      key: "capgemini",
      title: t("experience_items.capgemini.title"),
      company: t("experience_items.capgemini.company"),
      period: t("experience_items.capgemini.period"),
      desc: [
        t("experience_items.capgemini.description.0"),
        t("experience_items.capgemini.description.1"),
        t("experience_items.capgemini.description.2"),
      ],
    },
    {
      key: "freelance",
      title: t("experience_items.freelance.title"),
      company: t("experience_items.freelance.company"),
      period: t("experience_items.freelance.period"),
      desc: [
        t("experience_items.freelance.description.0"),
        t("experience_items.freelance.description.1"),
        t("experience_items.freelance.description.2"),
      ],
    },
  ];

  return (
    <section ref={ref} className="container">
      <BlockLabel n="004" label={t("experience_label").toUpperCase()} />
      <h2
        className="text-display-md text-frost mb-12"
        style={{ fontFamily: "var(--font-display)" }}
      >
        {t("experience_title")}
      </h2>

      <div className="space-y-0">
        {items.map((item, i) => (
          <motion.div
            key={item.key}
            className="grid lg:grid-cols-[220px_1fr] gap-6 py-10"
            style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: i * 0.15 }}
          >
            <div>
              <span
                className="text-label block mb-2"
                style={{ color: "#00FFEA", fontFamily: "var(--font-mono)" }}
              >
                {item.period}
              </span>
              <p className="text-sm text-ash">{item.company}</p>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-frost mb-4">{item.title}</h3>
              <ul className="space-y-2">
                {item.desc.map((d, j) => (
                  <li key={j} className="chain-dot text-sm text-ash/80 leading-relaxed pl-4">
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

// ─── Education ────────────────────────────────────────────────────────────────

function EducationSection() {
  const t = useTranslations("HomePage");
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const items = [
    {
      title: t("education_items.master.title"),
      school: t("education_items.master.school"),
      period: t("education_items.master.period"),
    },
    {
      title: t("education_items.diploma.title"),
      school: t("education_items.diploma.school"),
      period: t("education_items.diploma.period"),
    },
    {
      title: t("education_items.university.title"),
      school: t("education_items.university.school"),
      period: t("education_items.university.period"),
    },
  ];

  return (
    <section ref={ref} className="container">
      <BlockLabel n="005" label={t("education_label").toUpperCase()} />

      <div className="grid gap-0">
        {items.map((item, i) => (
          <motion.div
            key={item.title}
            className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-8"
            style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: i * 0.1 }}
          >
            <div className="space-y-1">
              <h3 className="text-lg font-semibold text-frost">{item.title}</h3>
              <p className="text-sm text-ash">{item.school}</p>
            </div>
            <span
              className="text-label flex-shrink-0"
              style={{ color: "#4A5568", fontFamily: "var(--font-mono)" }}
            >
              {item.period}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

// ─── Audits Teaser ───────────────────────────────────────────────────────────

function AuditsTeaser() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="container">
      <motion.div
        className="rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8"
        style={{
          background: "linear-gradient(135deg, rgba(0,255,234,0.04) 0%, rgba(123,47,255,0.04) 100%)",
          border: "1px solid rgba(0,255,234,0.12)",
        }}
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        <div className="flex items-start gap-5">
          <div
            className="flex h-12 w-12 items-center justify-center rounded-xl flex-shrink-0"
            style={{ background: "rgba(0,255,234,0.08)", border: "1px solid rgba(0,255,234,0.2)" }}
          >
            <Shield className="h-5 w-5" style={{ color: "#00FFEA" }} />
          </div>
          <div>
            <p className="text-label text-ash/50 mb-2">SMART CONTRACT SECURITY</p>
            <h2
              className="text-2xl md:text-3xl font-bold text-frost mb-3"
              style={{ fontFamily: "var(--font-display)" }}
            >
              7 Audits completed
            </h2>
            <p className="text-ash text-sm max-w-md leading-relaxed">
              Reentrancy, overflow, access control, oracle manipulation — reviewed
              across Ethereum & Polygon production contracts.
            </p>
          </div>
        </div>

        <Link
          href="/audits"
          className="flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold flex-shrink-0 transition hover:opacity-90"
          style={{ background: "#00FFEA", color: "#070A0F" }}
          data-cursor="OPEN"
        >
          View Audits
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </motion.div>
    </section>
  );
}

// ─── CTA ─────────────────────────────────────────────────────────────────────

function ContactCTA() {
  const t = useTranslations("HomePage");
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} className="container pb-20">
      <motion.div
        className="rounded-2xl p-10 md:p-16 text-center space-y-8"
        style={{
          background: "#0D1117",
          border: "1px solid rgba(255,255,255,0.06)",
        }}
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        <div>
          <p className="text-label text-ash/50 mb-4">{t("contact_label").toUpperCase()}</p>
          <h2
            className="text-display-md text-frost mx-auto max-w-2xl"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {t("contact_title")}
          </h2>
        </div>

        <p className="text-ash max-w-lg mx-auto leading-relaxed">
          {t("contact_desc")}
        </p>

        <div className="flex flex-wrap gap-4 justify-center">
          <Link
            href="/contact"
            className="flex items-center gap-2 rounded-xl px-8 py-4 text-sm font-semibold transition hover:opacity-90"
            style={{ background: "#00FFEA", color: "#070A0F" }}
            data-cursor="CONTACT"
          >
            {t("contact_cta")}
            <ArrowUpRight className="h-4 w-4" />
          </Link>
          <a
            href="https://github.com/Nicco6598"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-xl border px-8 py-4 text-sm transition hover:border-white/20 hover:text-frost"
            style={{ borderColor: "rgba(255,255,255,0.1)", color: "#8892A4" }}
          >
            <Github className="h-4 w-4" />
            GitHub
          </a>
        </div>
      </motion.div>
    </section>
  );
}

// ─── Main export ──────────────────────────────────────────────────────────────

export default function HomeClient() {
  return (
    <div className="space-y-28 md:space-y-40">
      <Hero />

      {/* Block 002 — Selected Work */}
      <SelectedWork />

      {/* Block 003 — About */}
      <AboutNarrative />

      {/* Block 004 — Stack / Skills */}
      <section className="container">
        <BlockLabel n="004" label="TECH STACK" />
        <SkillTree />
      </section>

      {/* Block 005 — Experience */}
      <ExperienceSection />

      {/* Block 006 — Education */}
      <EducationSection />

      {/* Audits teaser */}
      <AuditsTeaser />

      {/* CTA */}
      <ContactCTA />
    </div>
  );
}
