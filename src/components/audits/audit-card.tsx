"use client";

import { AlertTriangle, CheckCircle } from "lucide-react";

type Severity = "Critical" | "High" | "Medium" | "Low" | "Info";

interface Finding {
    severity: Severity;
    count: number;
}

interface AuditItem {
    id: number;
    name: string;
    chain: string;
    type: string;
    year: string;
    findings: Finding[];
    highlights: string[];
    status: "Completed" | "In Review";
}

const severityConfig: Record<Severity, { color: string; bg: string; border: string }> = {
    Critical: { color: "#f43f5e", bg: "rgba(244,63,94,0.08)", border: "rgba(244,63,94,0.2)" },
    High: { color: "#fb7185", bg: "rgba(251,113,133,0.08)", border: "rgba(251,113,133,0.2)" },
    Medium: { color: "#fbbf24", bg: "rgba(251,191,36,0.06)", border: "rgba(251,191,36,0.15)" },
    Low: { color: "#00ffd2", bg: "rgba(0,255,210,0.06)", border: "rgba(0,255,210,0.15)" },
    Info: { color: "#d946ef", bg: "rgba(217,70,239,0.06)", border: "rgba(217,70,239,0.15)" },
};

interface AuditCardProps {
    audit: AuditItem;
    index: number;
}

export const AuditCard = ({ audit, index }: AuditCardProps) => {
    const uniqueSeverities = Array.from(new Set(audit.findings.map((f) => f.severity)));
    const gradientColors = uniqueSeverities.map((s) => severityConfig[s].color);
    const hoverGradient =
        gradientColors.length > 1
            ? `linear-gradient(135deg, ${gradientColors[0]}15 0%, ${gradientColors[gradientColors.length - 1]}15 100%)`
            : `${gradientColors[0]}08`;

    return (
        <div
            className="card overflow-hidden group transition-all duration-500"
            onMouseEnter={(e) => {
                e.currentTarget.style.background = hoverGradient;
                e.currentTarget.style.borderColor = `${gradientColors[0]}40`;
                e.currentTarget.style.boxShadow = `0 10px 40px -15px ${gradientColors[0]}20`;
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.borderColor = "rgba(255,255,255,0.05)";
                e.currentTarget.style.boxShadow = "none";
            }}
        >
            <div className="p-6 flex flex-col md:flex-row md:items-center gap-5 justify-between">
                <div className="flex items-start gap-5">
                    <span
                        className="text-label flex-shrink-0 mt-1"
                        style={{ color: "#4A5568", fontFamily: "var(--font-mono)" }}
                    >
                        {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="space-y-2">
                        <div className="flex items-center flex-wrap gap-2">
                            <h2 className="text-lg font-semibold text-frost">{audit.name}</h2>
                            {audit.findings.some((f) => f.severity === "Critical") && (
                                <AlertTriangle className="h-4 w-4 flex-shrink-0" style={{ color: "#f43f5e" }} />
                            )}
                            <span className="flex items-center gap-1 text-label text-cyan">
                                <CheckCircle className="h-3 w-3" /> {audit.status}
                            </span>
                        </div>
                        <div className="flex flex-wrap gap-2">
                            <span className="tag">{audit.chain}</span>
                            <span className="tag">{audit.type}</span>
                            <span className="tag">{audit.year}</span>
                        </div>
                    </div>
                </div>

                <div className="flex flex-wrap gap-2 md:flex-shrink-0">
                    {audit.findings.map(({ severity, count }) => {
                        const cfg = severityConfig[severity];
                        return (
                            <span
                                key={severity}
                                className="text-label px-2.5 py-1 rounded"
                                style={{
                                    color: cfg.color,
                                    background: cfg.bg,
                                    border: `1px solid ${cfg.border}`,
                                }}
                            >
                                {count} {severity}
                            </span>
                        );
                    })}
                </div>
            </div>

            <div
                className="px-6 pb-6 space-y-2"
                style={{ borderTop: "1px solid rgba(255,255,255,0.04)" }}
            >
                <p className="text-label text-ash/30 pt-4 mb-3">KEY FINDINGS</p>
                <ul className="space-y-2">
                    {audit.highlights.map((h, i) => (
                        <li key={i} className="flex items-start gap-3 text-sm text-ash/70 leading-relaxed">
                            <span className="flex-shrink-0 mt-2 h-1.5 w-1.5 rounded-full bg-cyan" />
                            {h}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};
