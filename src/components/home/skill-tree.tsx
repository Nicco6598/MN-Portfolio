"use client";

import { useState, useCallback, useRef } from "react";
import { motion, AnimatePresence, useInView } from "motion/react";
import { useTranslations } from "next-intl";

type SkillLevel = "expert" | "advanced" | "intermediate";

interface Skill {
  name: string;
  level: SkillLevel;
  experience: number;
  projects?: number;
}

interface SkillCategory {
  id: string;
  titleKey: string;
  skills: Skill[];
}

const skillData: SkillCategory[] = [
  {
    id: "blockchain",
    titleKey: "blockchain_backend",
    skills: [
      { name: "Solidity", level: "expert", experience: 1.5, projects: 8 },
      { name: "Node.js", level: "advanced", experience: 2, projects: 10 },
      { name: "Express", level: "advanced", experience: 2, projects: 8 },
      { name: "Hardhat", level: "expert", experience: 1.5, projects: 7 },
      { name: "Python", level: "intermediate", experience: 1, projects: 3 },
      { name: "SQL", level: "intermediate", experience: 1.5, projects: 5 },
    ],
  },
  {
    id: "frontend",
    titleKey: "frontend",
    skills: [
      { name: "React", level: "expert", experience: 2.5, projects: 12 },
      { name: "Next.js", level: "expert", experience: 2, projects: 8 },
      { name: "TypeScript", level: "expert", experience: 2, projects: 10 },
      { name: "JavaScript", level: "expert", experience: 3, projects: 15 },
      { name: "Tailwind CSS", level: "expert", experience: 2, projects: 12 },
    ],
  },
  {
    id: "tooling",
    titleKey: "tooling",
    skills: [
      { name: "Git", level: "expert", experience: 3, projects: 20 },
      { name: "Web3.js", level: "advanced", experience: 1.5, projects: 7 },
      { name: "Ethers.js", level: "advanced", experience: 1, projects: 5 },
      { name: "Chainlink VRF", level: "intermediate", experience: 1, projects: 2 },
      { name: "Docker", level: "intermediate", experience: 1, projects: 3 },
    ],
  },
];

const levelColors: Record<SkillLevel, string> = {
  expert: "#00ffd2",
  advanced: "#d946ef",
  intermediate: "#f43f5e",
};

const levelPercentage: Record<SkillLevel, number> = {
  expert: 94,
  advanced: 74,
  intermediate: 52,
};

export default function SkillTree() {
  const t = useTranslations("HomePage");
  const tSkills = useTranslations("HomePage.skills");
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const [activeCategory, setActiveCategory] = useState<string>("blockchain");
  const [expandedSkill, setExpandedSkill] = useState<string | null>(null);

  const currentCategory = skillData.find((c) => c.id === activeCategory) || skillData[0];

  const handleSkillToggle = useCallback((skillName: string) => {
    setExpandedSkill((prev) => (prev === skillName ? null : skillName));
  }, []);

  const totalSkills = skillData.reduce((acc, c) => acc + c.skills.length, 0);
  const expertSkills = skillData.reduce(
    (acc, c) => acc + c.skills.filter((s) => s.level === "expert").length,
    0
  );

  const getLevelLabel = (level: SkillLevel) => {
    const map: Record<SkillLevel, string> = {
      expert: tSkills("expert"),
      advanced: tSkills("advanced"),
      intermediate: tSkills("intermediate"),
    };
    return map[level];
  };

  return (
    <div ref={ref} className="space-y-8">
      {/* Header stats */}
      <div className="flex flex-wrap gap-6">
        {[
          { value: totalSkills, label: tSkills("total_skills") },
          { value: expertSkills, label: tSkills("expert_level") },
          { value: skillData.length, label: tSkills("categories") },
        ].map(({ value, label }) => (
          <div key={label} className="flex items-baseline gap-2">
            <span
              className="font-bold"
              style={{
                fontFamily: "var(--font-mono)",
                color: "#00FFEA",
                fontSize: "clamp(1.5rem, 4vw, 2.5rem)",
              }}
            >
              {value}
            </span>
            <span className="text-label text-ash/50">{label}</span>
          </div>
        ))}
      </div>

      <div className="grid gap-8 lg:grid-cols-[240px_1fr]">
        {/* Category tabs */}
        <div className="flex lg:flex-col gap-2 overflow-x-auto pb-2 lg:pb-0 -mx-4 px-4 lg:mx-0 lg:px-0">
          {skillData.map((cat, i) => {
            const active = activeCategory === cat.id;
            return (
              <motion.button
                key={cat.id}
                onClick={() => {
                  setActiveCategory(cat.id);
                  setExpandedSkill(null);
                }}
                className={`flex-shrink-0 lg:flex-shrink rounded-xl px-4 py-3 text-left text-sm transition-all border ${active
                  ? "bg-cyan/10 border-cyan/30 text-frost"
                  : "bg-white/[0.02] border-white/5 text-ash"
                  }`}
                initial={{ opacity: 0, y: 12 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: i * 0.08 }}
              >
                <span className="font-medium">{tSkills(cat.titleKey)}</span>
                <span
                  className="ml-2 text-label"
                  style={{
                    fontFamily: "var(--font-mono)",
                    color: active ? "#00FFEA" : "#4A5568",
                  }}
                >
                  {cat.skills.length}
                </span>
              </motion.button>
            );
          })}
        </div>

        {/* Skills list */}
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="space-y-2"
        >
          {currentCategory.skills.map((skill, index) => {
            const expanded = expandedSkill === skill.name;
            const pct = levelPercentage[skill.level];

            return (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 12 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.35, delay: index * 0.06 }}
              >
                <button
                  onClick={() => handleSkillToggle(skill.name)}
                  className="card w-full text-left p-4 !bg-transparent transition-all duration-300"
                  style={{
                    borderColor: expanded ? `${levelColors[skill.level]}40` : "rgba(255,255,255,0.05)",
                    boxShadow: expanded ? `0 0 20px ${levelColors[skill.level]}10` : "none"
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = `${levelColors[skill.level]}60`;
                    e.currentTarget.style.background = `${levelColors[skill.level]}05`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = expanded ? `${levelColors[skill.level]}40` : "rgba(255,255,255,0.05)";
                    e.currentTarget.style.background = "transparent";
                  }}
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      {/* Address-style tag */}
                      <span
                        className="flex-shrink-0 text-label"
                        style={{
                          fontFamily: "var(--font-mono)",
                          color: levelColors[skill.level],
                        }}
                      >
                        0x{skill.name.slice(0, 3).toLowerCase()}
                      </span>
                      <span className="font-medium text-frost truncate">{skill.name}</span>
                    </div>

                    <div className="flex items-center gap-4 flex-shrink-0">
                      {/* Progress bar */}
                      <div className="hidden sm:flex items-center gap-2">
                        <div
                          className="h-1 w-20 rounded-full overflow-hidden"
                          style={{ background: "rgba(255,255,255,0.06)" }}
                        >
                          <motion.div
                            className="h-full rounded-full"
                            style={{ background: levelColors[skill.level] }}
                            initial={{ width: 0 }}
                            animate={inView ? { width: `${pct}%` } : {}}
                            transition={{ duration: 0.8, delay: index * 0.06 + 0.2 }}
                          />
                        </div>
                        <span
                          className="text-label"
                          style={{
                            fontFamily: "var(--font-mono)",
                            color: "#4A5568",
                          }}
                        >
                          {pct}%
                        </span>
                      </div>

                      <span
                        className="text-label hidden xs:block"
                        style={{ color: levelColors[skill.level], fontFamily: "var(--font-mono)" }}
                      >
                        {getLevelLabel(skill.level)}
                      </span>

                      <motion.span
                        className="text-ash"
                        animate={{ rotate: expanded ? 180 : 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 9l-7 7-7-7" />
                        </svg>
                      </motion.span>
                    </div>
                  </div>

                  {/* Expanded details */}
                  <AnimatePresence>
                    {expanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <div
                          className="grid grid-cols-2 gap-3 mt-4 pt-4"
                          style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
                        >
                          <div
                            className="rounded-lg p-3"
                            style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}
                          >
                            <p className="text-label text-ash/50 mb-1">{tSkills("experience")}</p>
                            <p className="font-semibold text-frost" style={{ fontFamily: "var(--font-mono)" }}>
                              {skill.experience}+ <span className="text-xs font-normal text-ash">{tSkills("years")}</span>
                            </p>
                          </div>
                          {skill.projects && (
                            <div
                              className="rounded-lg p-3"
                              style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}
                            >
                              <p className="text-label text-ash/50 mb-1">{tSkills("projects")}</p>
                              <p className="font-semibold text-frost" style={{ fontFamily: "var(--font-mono)" }}>
                                {skill.projects} <span className="text-xs font-normal text-ash">{tSkills("shipped")}</span>
                              </p>
                            </div>
                          )}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </button>
              </motion.div>
            );
          })}

          {/* Legend */}
          <div
            className="flex flex-wrap gap-4 pt-4 mt-2"
            style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}
          >
            <span className="text-label text-ash/40">{tSkills("proficiency")}</span>
            {(["expert", "advanced", "intermediate"] as SkillLevel[]).map((lvl) => (
              <div key={lvl} className="flex items-center gap-1.5">
                <span
                  className="block h-1.5 w-1.5 rounded-full"
                  style={{ background: levelColors[lvl] }}
                />
                <span className="text-label text-ash/50">{getLevelLabel(lvl)}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
