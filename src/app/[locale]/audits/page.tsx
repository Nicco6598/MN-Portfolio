import type { Metadata } from "next";
import { getLocale } from "next-intl/server";
import { ArrowUpRight, Shield, AlertTriangle, CheckCircle, Info } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Smart Contract Audits",
  description:
    "7 smart contract security audits completed — reentrancy, overflow, access control, oracle manipulation on Ethereum & Polygon.",
};

type Severity = "Critical" | "High" | "Medium" | "Low" | "Info";

interface AuditItem {
  id: number;
  name: string;
  chain: string;
  type: string;
  year: string;
  findings: { severity: Severity; count: number }[];
  highlights: string[];
  status: "Completed" | "In Review";
}

const audits: AuditItem[] = [
  {
    id: 1,
    name: "Moove NFT Marketplace",
    chain: "Polygon",
    type: "ERC-721 Marketplace",
    year: "2024",
    findings: [
      { severity: "High", count: 1 },
      { severity: "Medium", count: 2 },
      { severity: "Low", count: 3 },
    ],
    highlights: [
      "Reentrancy vulnerability in withdrawal function — patched with ReentrancyGuard",
      "Missing input validation on tokenId range",
      "Access control gap on admin function",
    ],
    status: "Completed",
  },
  {
    id: 2,
    name: "MyNFT VRF Contract",
    chain: "Ethereum",
    type: "ERC-721 + Chainlink VRF",
    year: "2024",
    findings: [
      { severity: "Medium", count: 1 },
      { severity: "Low", count: 2 },
      { severity: "Info", count: 2 },
    ],
    highlights: [
      "VRF callback not protected against re-entry — added mutex",
      "Subscription ID hardcoded in constructor — refactored to settable",
      "Gas optimization: redundant SLOAD in loop removed",
    ],
    status: "Completed",
  },
  {
    id: 3,
    name: "voyage. Travel Booking",
    chain: "Ethereum (Sepolia)",
    type: "Payment + Booking Contract",
    year: "2024",
    findings: [
      { severity: "High", count: 1 },
      { severity: "Medium", count: 1 },
      { severity: "Low", count: 1 },
    ],
    highlights: [
      "Unchecked return value on ETH transfer — switched to call{value}",
      "Integer overflow in package pricing calculation",
      "Missing event emission on booking cancellation",
    ],
    status: "Completed",
  },
  {
    id: 4,
    name: "DAO Smart Contract",
    chain: "Ethereum",
    type: "Governance / DAO",
    year: "2024",
    findings: [
      { severity: "Critical", count: 1 },
      { severity: "High", count: 2 },
      { severity: "Medium", count: 2 },
    ],
    highlights: [
      "Flash loan attack vector on proposal voting — added time-lock",
      "Proposal quorum bypass via share manipulation",
      "Centralized admin key with no multi-sig — flagged for production",
      "Weak randomness in proposal ID generation",
    ],
    status: "Completed",
  },
  {
    id: 5,
    name: "Capgemini NFT dApp",
    chain: "Polygon",
    type: "ML-powered NFT Mint",
    year: "2024",
    findings: [
      { severity: "Medium", count: 2 },
      { severity: "Low", count: 3 },
      { severity: "Info", count: 4 },
    ],
    highlights: [
      "Off-chain metadata not pinned to IPFS — migrated to decentralized storage",
      "OpenSea API key exposed in client-side code — moved to server",
      "Batch mint gas limit exceeded on large collections",
    ],
    status: "Completed",
  },
  {
    id: 6,
    name: "ERC-20 Token Contract",
    chain: "Ethereum",
    type: "Fungible Token",
    year: "2023",
    findings: [
      { severity: "Low", count: 2 },
      { severity: "Info", count: 3 },
    ],
    highlights: [
      "Approve/transferFrom front-running risk — documented with mitigation",
      "Missing zero-address checks in transfer",
    ],
    status: "Completed",
  },
  {
    id: 7,
    name: "Staking Rewards Contract",
    chain: "Polygon",
    type: "DeFi / Staking",
    year: "2023",
    findings: [
      { severity: "High", count: 1 },
      { severity: "Medium", count: 3 },
      { severity: "Low", count: 2 },
    ],
    highlights: [
      "Rewards calculation precision loss with small decimals — fixed with 1e18 scaling",
      "Missing slippage protection on withdrawal",
      "Unbounded loop on reward distribution — refactored to pull-over-push",
    ],
    status: "Completed",
  },
];

const severityConfig: Record<Severity, { color: string; bg: string; border: string }> = {
  Critical: { color: "#FF4444", bg: "rgba(255,68,68,0.08)", border: "rgba(255,68,68,0.2)" },
  High: { color: "#FF6B35", bg: "rgba(255,107,53,0.08)", border: "rgba(255,107,53,0.2)" },
  Medium: { color: "#FFB800", bg: "rgba(255,184,0,0.08)", border: "rgba(255,184,0,0.2)" },
  Low: { color: "#00FFEA", bg: "rgba(0,255,234,0.06)", border: "rgba(0,255,234,0.15)" },
  Info: { color: "#7B2FFF", bg: "rgba(123,47,255,0.06)", border: "rgba(123,47,255,0.15)" },
};

const totalFindings = audits.reduce(
  (acc, a) => {
    a.findings.forEach(({ severity, count }) => {
      acc[severity] = (acc[severity] || 0) + count;
    });
    return acc;
  },
  {} as Record<string, number>
);

export default async function AuditsPage() {
  const locale = await getLocale();
  const isEn = locale === "en";

  return (
    <div className="pb-24">
      {/* Header */}
      <section className="container pt-24 pb-16" style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
        <p className="text-label text-ash/40 mb-6" style={{ fontFamily: "var(--font-mono)" }}>
          SMART CONTRACT SECURITY
        </p>
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] items-end">
          <div className="space-y-4 max-w-2xl">
            <h1
              className="text-display-md text-frost"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Security Audits
            </h1>
            <p className="text-lg text-ash leading-relaxed">
              {isEn
                ? "7 smart contract security reviews completed across Ethereum and Polygon. Each audit covers reentrancy, access control, arithmetic safety, oracle manipulation, and gas optimization."
                : "7 audit di sicurezza su smart contract completati su Ethereum e Polygon. Ogni revisione copre reentrancy, controllo accessi, sicurezza aritmetica, manipolazione oracle e ottimizzazione gas."}
            </p>
          </div>

          {/* Stats */}
          <div
            className="rounded-2xl p-6 space-y-4 min-w-[200px]"
            style={{ background: "#0D1117", border: "1px solid rgba(255,255,255,0.06)" }}
          >
            <p className="text-label text-ash/40">FINDINGS SUMMARY</p>
            {(["Critical", "High", "Medium", "Low", "Info"] as Severity[]).map((sev) => {
              const cfg = severityConfig[sev];
              const count = totalFindings[sev] || 0;
              return (
                <div key={sev} className="flex items-center justify-between gap-4">
                  <span
                    className="text-label px-2 py-0.5 rounded"
                    style={{ color: cfg.color, background: cfg.bg, border: `1px solid ${cfg.border}` }}
                  >
                    {sev}
                  </span>
                  <span
                    className="font-bold"
                    style={{ fontFamily: "var(--font-mono)", color: cfg.color }}
                  >
                    {count}
                  </span>
                </div>
              );
            })}
            <div
              className="pt-3 flex items-center justify-between"
              style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}
            >
              <span className="text-label text-ash/50">TOTAL</span>
              <span
                className="font-bold text-frost"
                style={{ fontFamily: "var(--font-mono)" }}
              >
                {Object.values(totalFindings).reduce((a, b) => a + b, 0)}
              </span>
            </div>
          </div>
        </div>

        {/* Stats row */}
        <div className="mt-10 flex flex-wrap gap-8">
          {[
            { value: "7", label: isEn ? "Audits completed" : "Audit completati" },
            { value: "2", label: isEn ? "Chains reviewed" : "Chain revisionate" },
            { value: "100%", label: isEn ? "Critical findings resolved" : "Critici risolti" },
          ].map(({ value, label }) => (
            <div key={label}>
              <div
                className="font-bold leading-none"
                style={{
                  fontFamily: "var(--font-mono)",
                  color: "#00FFEA",
                  fontSize: "clamp(2rem, 5vw, 3.5rem)",
                }}
              >
                {value}
              </div>
              <div className="text-label text-ash/50 mt-1">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Audit list */}
      <section className="container py-16 space-y-6">
        {audits.map((audit, index) => (
          <div
            key={audit.id}
            className="rounded-2xl overflow-hidden transition-all group"
            style={{ background: "#0F1115", border: "1px solid rgba(255,255,255,0.06)" }}
          >
            {/* Header row */}
            <div className="p-6 flex flex-col md:flex-row md:items-center gap-5 justify-between">
              <div className="flex items-start gap-5">
                {/* Index */}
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
                      <AlertTriangle
                        className="h-4 w-4 flex-shrink-0"
                        style={{ color: "#FF4444" }}
                      />
                    )}
                    <span
                      className="flex items-center gap-1 text-label"
                      style={{ color: "#00FFEA" }}
                    >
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

              {/* Findings badges */}
              <div className="flex flex-wrap gap-2 md:flex-shrink-0">
                {audit.findings.map(({ severity, count }) => {
                  const cfg = severityConfig[severity];
                  return (
                    <span
                      key={severity}
                      className="text-label px-2.5 py-1 rounded"
                      style={{ color: cfg.color, background: cfg.bg, border: `1px solid ${cfg.border}` }}
                    >
                      {count} {severity}
                    </span>
                  );
                })}
              </div>
            </div>

            {/* Highlights */}
            <div
              className="px-6 pb-6 space-y-2"
              style={{ borderTop: "1px solid rgba(255,255,255,0.04)" }}
            >
              <p className="text-label text-ash/30 pt-4 mb-3">KEY FINDINGS</p>
              <ul className="space-y-2">
                {audit.highlights.map((h, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-3 text-sm text-ash/70 leading-relaxed"
                  >
                    <span
                      className="flex-shrink-0 mt-1 h-1.5 w-1.5 rounded-full"
                      style={{ background: "#00FFEA", marginTop: "6px" }}
                    />
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </section>

      {/* CTA */}
      <section className="container">
        <div
          className="rounded-2xl p-10 text-center space-y-6"
          style={{
            background: "linear-gradient(135deg, rgba(0,255,234,0.04) 0%, rgba(123,47,255,0.04) 100%)",
            border: "1px solid rgba(0,255,234,0.1)",
          }}
        >
          <div className="flex justify-center">
            <div
              className="flex h-14 w-14 items-center justify-center rounded-2xl"
              style={{ background: "rgba(0,255,234,0.08)", border: "1px solid rgba(0,255,234,0.2)" }}
            >
              <Shield className="h-6 w-6" style={{ color: "#00FFEA" }} />
            </div>
          </div>
          <div className="space-y-3 max-w-lg mx-auto">
            <h2
              className="text-2xl font-semibold text-frost"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {isEn ? "Need a security review?" : "Hai bisogno di un audit?"}
            </h2>
            <p className="text-ash">
              {isEn
                ? "I review Solidity contracts for vulnerabilities before mainnet deployment. Get in touch with your codebase and I'll provide a detailed report."
                : "Revisiono contratti Solidity alla ricerca di vulnerabilità prima del deploy in mainnet. Contattami con il tuo codebase per un report dettagliato."}
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-xl px-8 py-3 text-sm font-semibold transition hover:opacity-90"
            style={{ background: "#00FFEA", color: "#070A0F" }}
          >
            {isEn ? "Request an audit" : "Richiedi un audit"}
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
