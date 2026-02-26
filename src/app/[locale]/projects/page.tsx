"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { useLocale, useTranslations } from "next-intl";
import { ArrowUpRight, Github, ExternalLink, Search, X, Filter } from "lucide-react";
import { projects, sortedProjects } from "@/data/projects";

const ALL_TYPES = "ALL";
const typeOptions = Array.from(new Set(projects.map((p) => p.type)));
const languageOptions = Array.from(new Set(projects.flatMap((p) => p.languages)));

type SortOption = "date-desc" | "date-asc" | "name-asc" | "name-desc";

export default function ProjectsPage() {
  const t = useTranslations("Projects");
  const locale = useLocale();
  const [query, setQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState<string>(ALL_TYPES);
  const [languageFilters, setLanguageFilters] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<SortOption>("date-desc");
  const [focusedIndex, setFocusedIndex] = useState(-1);

  const filteredProjects = useMemo(() => {
    const q = query.toLowerCase();
    let filtered = sortedProjects.filter((p) => {
      const matchQ =
        p.title.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q);
      const matchType = typeFilter === ALL_TYPES || p.type === typeFilter;
      const matchLang =
        languageFilters.length === 0 ||
        languageFilters.some((l) => p.languages.includes(l));
      return matchQ && matchType && matchLang;
    });

    filtered = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case "date-desc": return parseInt(b.year) - parseInt(a.year);
        case "date-asc": return parseInt(a.year) - parseInt(b.year);
        case "name-asc": return a.title.localeCompare(b.title);
        case "name-desc": return b.title.localeCompare(a.title);
        default: return 0;
      }
    });

    return filtered;
  }, [query, typeFilter, languageFilters, sortBy]);

  const toggleLang = (lang: string) => {
    setLanguageFilters((prev) =>
      prev.includes(lang) ? prev.filter((l) => l !== lang) : [...prev, lang]
    );
  };

  const resetFilters = () => {
    setQuery("");
    setTypeFilter(ALL_TYPES);
    setLanguageFilters([]);
  };

  const hasFilters = query !== "" || typeFilter !== ALL_TYPES || languageFilters.length > 0;

  const getTypeLabel = (type: string) => {
    const map: Record<string, string> = {
      "Sviluppo di dApp": t("type_dapp"),
      "Sviluppo Blockchain": t("type_blockchain"),
      "Sviluppo Web": t("type_web"),
      "Sviluppo Smart Contract": t("type_smart_contract"),
      "Sviluppo Full-stack": t("type_fullstack"),
    };
    return map[type] || type;
  };

  // Keyboard nav
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!filteredProjects.length) return;
      const max = filteredProjects.length - 1;
      if (e.key === "ArrowRight") { e.preventDefault(); setFocusedIndex((i) => Math.min(i + 1, max)); }
      if (e.key === "ArrowLeft") { e.preventDefault(); setFocusedIndex((i) => Math.max(i - 1, 0)); }
      if (e.key === "ArrowDown") { e.preventDefault(); setFocusedIndex((i) => Math.min(i + 3, max)); }
      if (e.key === "ArrowUp") { e.preventDefault(); setFocusedIndex((i) => Math.max(i - 3, 0)); }
      if (e.key === "Enter" && focusedIndex >= 0) {
        window.location.href = `/${locale}/projects/${filteredProjects[focusedIndex].id}`;
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [filteredProjects, focusedIndex, locale]);

  return (
    <div className="space-y-14 pb-24">
      {/* Header */}
      <section className="container pt-24">
        <div className="space-y-6">
          <p className="text-label text-ash/50">{t("label").toUpperCase()}</p>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <h1
                className="text-display-md text-frost mb-3"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {t("title")}
              </h1>
              <p className="text-ash leading-relaxed">{t("subtitle")}</p>
            </div>
            <div className="flex gap-3">
              <span className="tag">{sortedProjects.length} {t("projects_count")}</span>
              <span className="tag">{languageOptions.length} {t("stack_count")}</span>
            </div>
          </div>
        </div>
      </section>

      <section className="container space-y-5">
        {/* Filters */}
        <div
          className="rounded-2xl p-5 space-y-4"
          style={{ background: "#0D1117", border: "1px solid rgba(255,255,255,0.06)" }}
        >
          {/* Search row */}
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ash/50" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t("search_placeholder")}
                className="h-11 w-full rounded-xl pl-11 pr-10 text-sm text-frost outline-none transition"
                style={{
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.06)",
                }}
                onFocus={(e) => (e.target.style.borderColor = "rgba(0,255,234,0.3)")}
                onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.06)")}
              />
              {query && (
                <button
                  onClick={() => setQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-ash/50 hover:text-frost transition"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="flex gap-2 flex-wrap">
              {/* Type filter */}
              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="h-11 rounded-xl px-4 text-sm text-ash outline-none transition appearance-none pr-8"
                style={{
                  background: "#0F1115",
                  border: "1px solid rgba(255,255,255,0.06)",
                }}
              >
                <option value={ALL_TYPES}>{t("filter_all")}</option>
                {typeOptions.map((o) => (
                  <option key={o} value={o}>{getTypeLabel(o)}</option>
                ))}
              </select>

              {/* Sort */}
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="h-11 rounded-xl px-4 text-sm text-ash outline-none transition appearance-none"
                style={{
                  background: "#0F1115",
                  border: "1px solid rgba(255,255,255,0.06)",
                }}
              >
                <option value="date-desc">{t("sort_recent")}</option>
                <option value="date-asc">{t("sort_oldest")}</option>
                <option value="name-asc">{t("sort_az")}</option>
                <option value="name-desc">{t("sort_za")}</option>
              </select>

              {hasFilters && (
                <button
                  onClick={resetFilters}
                  className="h-11 flex items-center gap-2 rounded-xl px-4 text-sm text-ash/60 hover:text-frost transition"
                  style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}
                >
                  <X className="h-3.5 w-3.5" />
                  {t("reset")}
                </button>
              )}
            </div>
          </div>

          {/* Language tags */}
          <div className="flex flex-wrap gap-2">
            {languageOptions.map((lang) => {
              const active = languageFilters.includes(lang);
              return (
                <button
                  key={lang}
                  onClick={() => toggleLang(lang)}
                  className="tag transition"
                  style={
                    active
                      ? { borderColor: "rgba(0,255,234,0.4)", color: "#00FFEA", background: "rgba(0,255,234,0.06)" }
                      : {}
                  }
                >
                  {lang}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active filters */}
        <AnimatePresence>
          {hasFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="flex flex-wrap items-center gap-2"
            >
              <span className="text-label text-ash/40">{t("active_filters")}</span>
              {query && (
                <span
                  className="flex items-center gap-1.5 rounded px-2.5 py-1 text-xs"
                  style={{ background: "rgba(0,255,234,0.06)", color: "#00FFEA", border: "1px solid rgba(0,255,234,0.2)" }}
                >
                  &ldquo;{query}&rdquo;
                  <button onClick={() => setQuery("")}><X className="h-3 w-3" /></button>
                </span>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Results count */}
        <div className="flex items-center justify-between">
          <p className="text-label text-ash/50">
            {t("showing")} <span className="text-frost">{filteredProjects.length}</span>{" "}
            {t("of")} <span className="text-frost">{sortedProjects.length}</span> {t("projects_count")}
          </p>
          <p className="text-label text-ash/30 hidden md:block">{t("keyboard_nav")}</p>
        </div>

        {/* Grid */}
        {filteredProjects.length === 0 ? (
          <div
            className="rounded-2xl p-16 text-center"
            style={{ background: "#0D1117", border: "1px solid rgba(255,255,255,0.06)" }}
          >
            <div className="mx-auto max-w-md space-y-4">
              <p className="text-4xl text-ash/20 font-mono">[ ]</p>
              <h3 className="text-xl font-semibold text-frost">{t("no_results_title")}</h3>
              <p className="text-ash">{t("no_results_desc")}</p>
              <button
                onClick={resetFilters}
                className="mx-auto flex items-center gap-2 rounded-xl px-6 py-3 text-sm transition"
                style={{ background: "rgba(0,255,234,0.06)", border: "1px solid rgba(0,255,234,0.2)", color: "#00FFEA" }}
              >
                <Filter className="h-4 w-4" /> {t("remove_filters")}
              </button>
            </div>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project, index) => {
              const title = locale === "en" && project.titleEn ? project.titleEn : project.title;
              const desc = locale === "en" && project.shortDescriptionEn
                ? project.shortDescriptionEn
                : project.shortDescription;
              const isFocused = focusedIndex === index;

              return (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.04, duration: 0.4 }}
                  className="group flex flex-col rounded-2xl overflow-hidden transition-all"
                  style={{
                    background: "#0F1115",
                    border: isFocused
                      ? "1px solid rgba(0,255,234,0.4)"
                      : "1px solid rgba(255,255,255,0.06)",
                  }}
                >
                  {/* Image */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-void">
                    <Image
                      src={project.imageUrl}
                      alt={title}
                      width={600}
                      height={375}
                      className="h-full w-full object-contain p-5 transition-transform duration-500 group-hover:scale-105"
                    />
                    {/* Status */}
                    {project.status && (
                      <div className="absolute top-3 right-3">
                        <span
                          className="text-label px-2.5 py-1 rounded"
                          style={{
                            background: "rgba(0,255,234,0.08)",
                            border: "1px solid rgba(0,255,234,0.2)",
                            color: "#00FFEA",
                          }}
                        >
                          {project.status === "In Sviluppo" ? t("status_dev") : project.status === "Aggiornato a NextJS" ? t("status_updated_next") : project.status}
                        </span>
                      </div>
                    )}
                    <div className="absolute bottom-3 left-3 flex gap-2">
                      <span className="tag">{project.year}</span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex flex-1 flex-col p-5 space-y-4">
                    <div className="flex-1">
                      <h2 className="font-semibold text-frost mb-2 transition-colors group-hover:text-cyan"
                        style={{ fontSize: "1rem" }}>
                        {title}
                      </h2>
                      <p className="text-sm text-ash/70 leading-relaxed line-clamp-2">{desc}</p>
                    </div>

                    {/* Links */}
                    <div className="flex items-center justify-between">
                      <div className="flex gap-2">
                        {project.githubLink !== "#" && (
                          <a
                            href={project.githubLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs text-ash transition hover:text-frost"
                            style={{ borderColor: "rgba(255,255,255,0.08)" }}
                            onClick={(e) => e.stopPropagation()}
                          >
                            <Github className="h-3 w-3" /> GitHub
                          </a>
                        )}
                        {project.vercelLink !== "#" && (
                          <a
                            href={project.vercelLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs text-ash transition hover:text-frost"
                            style={{ borderColor: "rgba(255,255,255,0.08)" }}
                            onClick={(e) => e.stopPropagation()}
                          >
                            <ExternalLink className="h-3 w-3" /> Live
                          </a>
                        )}
                      </div>
                      <Link
                        href={`/${locale}/projects/${project.id}`}
                        className="flex items-center gap-1 text-xs text-ash/60 hover:text-cyan transition"
                        data-cursor="VIEW"
                      >
                        {t("projects_count") === "projects" ? "Case study" : "Dettagli"}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </Link>
                    </div>

                    {/* Tags */}
                    <div
                      className="flex flex-wrap gap-1.5 pt-3"
                      style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}
                    >
                      {project.languages.slice(0, 4).map((lang) => (
                        <button
                          key={lang}
                          onClick={() => toggleLang(lang)}
                          className="tag transition hover:border-cyan/30 hover:text-cyan"
                        >
                          {lang}
                        </button>
                      ))}
                      {project.languages.length > 4 && (
                        <span className="tag text-ash/30">+{project.languages.length - 4}</span>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
