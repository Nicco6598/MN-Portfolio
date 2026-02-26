import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowUpRight, ArrowLeft, Github, ExternalLink } from "lucide-react";
import type { Metadata } from "next";
import { getLocale } from "next-intl/server";
import { routing, Link } from "@/i18n/routing";
import { projects, sortedProjects } from "@/data/projects";
import { generateProjectStructuredData, generateBreadcrumbStructuredData } from "@/lib/structured-data";

export const generateStaticParams = () =>
  routing.locales.flatMap((locale) =>
    projects.map((project) => ({ locale, id: String(project.id) }))
  );

type PageProps = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const locale = await getLocale();
  const project = projects.find((p) => String(p.id) === id);
  if (!project) return { title: "Project not found" };

  const isEn = locale === "en";
  const title = `${isEn && project.titleEn ? project.titleEn : project.title} — Case Study`;
  const description = isEn && project.shortDescriptionEn ? project.shortDescriptionEn : project.shortDescription;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: [{ url: project.imageUrl, width: 1200, height: 630 }],
    },
    keywords: [...project.languages, project.type, "Web3", "Blockchain", "Marco Niccolini"],
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { id } = await params;
  const locale = await getLocale();
  const project = projects.find((p) => String(p.id) === id);
  if (!project) notFound();

  const isEn = locale === "en";
  const title = isEn && project.titleEn ? project.titleEn : project.title;
  const shortDesc = isEn && project.shortDescriptionEn ? project.shortDescriptionEn : project.shortDescription;
  const fullDesc = isEn && project.fullDescriptionEn ? project.fullDescriptionEn : project.fullDescription;
  const todoItems = isEn && project.todoEn ? project.todoEn : project.todo;

  const structuredData = generateProjectStructuredData(project, `https://mn-portfolio-orpin.vercel.app/projects/${id}`);
  const breadcrumbData = generateBreadcrumbStructuredData([
    { name: "Home", url: "https://mn-portfolio-orpin.vercel.app" },
    { name: "Projects", url: "https://mn-portfolio-orpin.vercel.app/projects" },
    { name: title, url: `https://mn-portfolio-orpin.vercel.app/projects/${id}` },
  ]);

  // Next project (circular)
  const sortedIdx = sortedProjects.findIndex((p) => p.id === project.id);
  const nextProject = sortedProjects[(sortedIdx + 1) % sortedProjects.length];
  const nextTitle = isEn && nextProject.titleEn ? nextProject.titleEn : nextProject.title;

  return (
    <div className="pb-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbData) }} />

      {/* Back + breadcrumb */}
      <div className="container pt-24 pb-6">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-sm text-ash/60 hover:text-frost transition chain-line"
        >
          <ArrowLeft className="h-4 w-4" />
          {isEn ? "All projects" : "Tutti i progetti"}
        </Link>
      </div>

      {/* Hero */}
      <section className="container space-y-8 pb-16" style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
        <div className="space-y-4 max-w-3xl">
          <p className="text-label text-ash/40" style={{ fontFamily: "var(--font-mono)" }}>
            CASE STUDY · {project.year} · {project.type}
          </p>
          <h1
            className="text-display-md text-frost"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {title}
          </h1>
          <p className="text-lg text-ash leading-relaxed">{shortDesc}</p>
        </div>

        {/* Links */}
        <div className="flex flex-wrap gap-3">
          {project.vercelLink !== "#" && (
            <a
              href={project.vercelLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-medium transition hover:opacity-90"
              style={{ background: "#00FFEA", color: "#070A0F" }}
            >
              Live Demo <ExternalLink className="h-4 w-4" />
            </a>
          )}
          {project.githubLink !== "#" && (
            <a
              href={project.githubLink}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-xl border px-5 py-2.5 text-sm text-ash transition hover:text-frost hover:border-white/20"
              style={{ borderColor: "rgba(255,255,255,0.1)" }}
            >
              <Github className="h-4 w-4" /> GitHub
            </a>
          )}
        </div>

        {/* Stack tags */}
        <div className="flex flex-wrap gap-2">
          {project.languages.map((lang) => (
            <span key={lang} className="tag">{lang}</span>
          ))}
        </div>
      </section>

      {/* Main content */}
      <section className="container grid gap-16 py-16 lg:grid-cols-[1fr_320px]">
        {/* Left — description narrative */}
        <div className="space-y-12">
          {/* Image */}
          <div
            className="rounded-2xl overflow-hidden"
            style={{ border: "1px solid rgba(255,255,255,0.06)" }}
          >
            <Image
              src={project.imageUrl}
              alt={title}
              width={960}
              height={600}
              className="w-full h-auto object-contain bg-void p-8"
              style={{ maxHeight: "480px" }}
              priority
            />
          </div>

          {/* Full description */}
          <div className="space-y-5">
            <h2
              className="text-xl font-semibold text-frost"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {isEn ? "About this project" : "Sul progetto"}
            </h2>
            <div className="space-y-4 text-ash leading-relaxed">
              {fullDesc.split("\n\n").map((para, i) => (
                <p key={i} className="text-[15px]">{para}</p>
              ))}
            </div>
          </div>

          {/* Todo / current focus */}
          {todoItems && todoItems.length > 0 && (
            <div className="space-y-4">
              <h2
                className="text-xl font-semibold text-frost"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {isEn ? "Current focus" : "Focus attuali"}
              </h2>
              <ul className="space-y-3">
                {todoItems.map((item, i) => (
                  <li key={i} className="flex items-start gap-4 text-sm text-ash leading-relaxed">
                    <span
                      className="flex-shrink-0 text-label mt-0.5"
                      style={{ color: "#00FFEA", fontFamily: "var(--font-mono)" }}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Right — meta sidebar */}
        <div className="space-y-6">
          <div
            className="rounded-2xl p-6 space-y-5"
            style={{ background: "#0D1117", border: "1px solid rgba(255,255,255,0.06)" }}
          >
            <h3 className="text-label text-ash/50">PROJECT INFO</h3>

            {[
              { label: "YEAR", value: project.year },
              { label: "PERIOD", value: project.month },
              { label: "TYPE", value: project.type },
              ...(project.status ? [{ label: "STATUS", value: project.status }] : []),
            ].map(({ label, value }) => (
              <div
                key={label}
                className="flex items-start justify-between gap-4 pb-4"
                style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}
              >
                <span className="text-label text-ash/40" style={{ fontFamily: "var(--font-mono)" }}>{label}</span>
                <span className="text-sm text-frost text-right">{value}</span>
              </div>
            ))}

            <div>
              <p className="text-label text-ash/40 mb-3" style={{ fontFamily: "var(--font-mono)" }}>STACK</p>
              <div className="flex flex-wrap gap-1.5">
                {project.languages.map((lang) => (
                  <span key={lang} className="tag">{lang}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Next project */}
      <section className="container py-12" style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        <div className="flex items-center justify-between gap-8">
          <div>
            <p className="text-label text-ash/40 mb-2">NEXT PROJECT</p>
            <p className="text-xl font-semibold text-frost">{nextTitle}</p>
          </div>
          <Link
            href={`/projects/${nextProject.id}`}
            className="flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-medium flex-shrink-0 transition hover:opacity-90"
            style={{ background: "#00FFEA", color: "#070A0F" }}
            data-cursor="NEXT"
          >
            {isEn ? "View" : "Vai"}
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
