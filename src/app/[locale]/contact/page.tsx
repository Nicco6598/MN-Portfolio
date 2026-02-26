"use client";

import { useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "motion/react";
import { CalendarClock, Github, Linkedin, MapPin, Send, CheckCircle, ArrowUpRight } from "lucide-react";

type ContactFormValues = {
  name: string;
  email: string;
  projectType?: string;
  message: string;
};

const defaultValues: ContactFormValues = {
  name: "",
  email: "",
  projectType: "",
  message: "",
};

const socials = [
  { label: "GitHub", href: "https://github.com/Nicco6598", icon: Github },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/marconiccolini-/", icon: Linkedin },
];

const inputBase = {
  background: "rgba(255,255,255,0.03)",
  border: "1px solid rgba(255,255,255,0.08)",
  color: "#F0F4F8",
  outline: "none",
} as React.CSSProperties;

const ContactPage = () => {
  const t = useTranslations("Contact");
  const [submitted, setSubmitted] = useState(false);

  const contactMethods = [
    {
      icon: MapPin,
      label: t("methods_base_label"),
      value: t("methods_base_value"),
      helper: t("methods_base_helper"),
    },
    {
      icon: CalendarClock,
      label: t("methods_availability_label"),
      value: t("methods_availability_value"),
      helper: t("methods_availability_helper"),
    },
  ];

  const projectTypes = [
    t("project_type_product"),
    t("project_type_brand"),
    t("project_type_dapp"),
    t("project_type_smart_contract"),
    t("project_type_other"),
  ];

  const contactSchema = z.object({
    name: z.string().min(2, t("errors.name_min")),
    email: z.string().email(t("errors.email_invalid")),
    projectType: z.string().optional(),
    message: z.string().min(20, t("errors.message_min")),
  });

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues,
  });

  const onSubmit = async (values: ContactFormValues) => {
    await new Promise(resolve => setTimeout(resolve, 800));
    console.table(values);
    setSubmitted(true);
    reset(defaultValues);
    setTimeout(() => setSubmitted(false), 4000);
  };

  const contactStats = useMemo(
    () => [
      { label: t("stats_response"), value: "< 24h" },
      { label: t("stats_clients"), value: "100%" },
      { label: t("stats_shipped"), value: "9" },
    ],
    [t],
  );

  return (
    <div className="pb-24">
      {/* Header */}
      <section
        className="container pt-24 pb-16"
        style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}
      >
        <p className="text-label text-ash/40 mb-6" style={{ fontFamily: "var(--font-mono)" }}>
          GET IN TOUCH
        </p>
        <div className="max-w-2xl space-y-4">
          <h1
            className="text-display-md text-frost"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {t("title")}
          </h1>
          <p className="text-lg text-ash leading-relaxed">{t("subtitle")}</p>
        </div>

        {/* Stats row */}
        <div className="mt-10 flex flex-wrap gap-8">
          {contactStats.map(({ value, label }) => (
            <div key={label}>
              <div
                className="font-bold leading-none"
                style={{
                  fontFamily: "var(--font-mono)",
                  color: "#00FFEA",
                  fontSize: "clamp(2rem, 5vw, 3rem)",
                }}
              >
                {value}
              </div>
              <div className="text-label text-ash/50 mt-1">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Main grid */}
      <section className="container grid gap-12 py-16 lg:grid-cols-[1fr_420px]">
        {/* Left — info */}
        <div className="space-y-10">
          {/* Contact methods */}
          <div className="space-y-4">
            <p className="text-label text-ash/40" style={{ fontFamily: "var(--font-mono)" }}>
              DETAILS
            </p>
            {contactMethods.map((method) => (
              <div
                key={method.label}
                className="flex items-start gap-4 rounded-2xl p-5"
                style={{
                  background: "#0F1115",
                  border: "1px solid rgba(255,255,255,0.06)",
                }}
              >
                <div
                  className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl"
                  style={{ background: "rgba(0,255,234,0.06)", border: "1px solid rgba(0,255,234,0.15)" }}
                >
                  <method.icon className="h-4 w-4" style={{ color: "#00FFEA" }} />
                </div>
                <div>
                  <p className="text-label text-ash/50 mb-1">{method.label}</p>
                  <p className="text-sm font-medium text-frost">{method.value}</p>
                  {method.helper && (
                    <p className="text-xs text-ash/50 mt-0.5">{method.helper}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Socials */}
          <div className="space-y-4">
            <p className="text-label text-ash/40" style={{ fontFamily: "var(--font-mono)" }}>
              SOCIAL
            </p>
            <div className="flex flex-col gap-2">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-2xl p-4 transition-all"
                  style={{
                    background: "#0F1115",
                    border: "1px solid rgba(255,255,255,0.06)",
                  }}
                >
                  <s.icon className="h-4 w-4 text-ash" />
                  <span className="text-sm text-ash">{s.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 ml-auto" style={{ color: "rgba(136,146,164,0.3)" }} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Right — form */}
        <div
          className="rounded-2xl p-8"
          style={{ background: "#0F1115", border: "1px solid rgba(255,255,255,0.06)" }}
        >
          {submitted ? (
            <motion.div
              className="flex flex-col items-center justify-center gap-5 py-20 text-center"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <div
                className="flex h-14 w-14 items-center justify-center rounded-2xl"
                style={{ background: "rgba(0,255,234,0.08)", border: "1px solid rgba(0,255,234,0.2)" }}
              >
                <CheckCircle className="h-6 w-6" style={{ color: "#00FFEA" }} />
              </div>
              <p className="text-xl font-semibold text-frost">{t("form_success_title")}</p>
            </motion.div>
          ) : (
            <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
              <p className="text-label text-ash/40 mb-6" style={{ fontFamily: "var(--font-mono)" }}>
                SEND A MESSAGE
              </p>

              {/* Name */}
              <div className="space-y-2">
                <label className="text-label text-ash/50">{t("name_label")}</label>
                <input
                  {...register("name")}
                  className="h-11 w-full rounded-xl px-4 text-sm transition-all"
                  style={inputBase}
                  placeholder={t("name_placeholder")}
                  onFocus={(e) => (e.target.style.borderColor = "rgba(0,255,234,0.3)")}
                  onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.08)")}
                />
                {errors.name && (
                  <p className="text-xs" style={{ color: "#FF6B35" }}>{errors.name.message}</p>
                )}
              </div>

              {/* Email */}
              <div className="space-y-2">
                <label className="text-label text-ash/50">{t("email_label")}</label>
                <input
                  {...register("email")}
                  className="h-11 w-full rounded-xl px-4 text-sm transition-all"
                  style={inputBase}
                  placeholder={t("email_placeholder")}
                  onFocus={(e) => (e.target.style.borderColor = "rgba(0,255,234,0.3)")}
                  onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.08)")}
                />
                {errors.email && (
                  <p className="text-xs" style={{ color: "#FF6B35" }}>{errors.email.message}</p>
                )}
              </div>

              {/* Project type */}
              <div className="space-y-2">
                <label className="text-label text-ash/50">{t("project_type_label")}</label>
                <select
                  {...register("projectType")}
                  className="h-11 w-full rounded-xl px-4 text-sm appearance-none transition-all"
                  style={inputBase}
                  onFocus={(e) => ((e.target as HTMLSelectElement).style.borderColor = "rgba(0,255,234,0.3)")}
                  onBlur={(e) => ((e.target as HTMLSelectElement).style.borderColor = "rgba(255,255,255,0.08)")}
                >
                  <option value="" style={{ background: "#0D1117" }}>{t("select_placeholder")}</option>
                  {projectTypes.map((option) => (
                    <option key={option} value={option} style={{ background: "#0D1117" }}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              {/* Message */}
              <div className="space-y-2">
                <label className="text-label text-ash/50">{t("message_label")}</label>
                <textarea
                  {...register("message")}
                  rows={5}
                  className="w-full rounded-xl px-4 py-3 text-sm transition-all resize-none"
                  style={inputBase}
                  placeholder={t("message_placeholder")}
                  onFocus={(e) => (e.target.style.borderColor = "rgba(0,255,234,0.3)")}
                  onBlur={(e) => (e.target.style.borderColor = "rgba(255,255,255,0.08)")}
                />
                {errors.message && (
                  <p className="text-xs" style={{ color: "#FF6B35" }}>{errors.message.message}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
                style={{ background: "#00FFEA", color: "#070A0F" }}
              >
                {isSubmitting ? t("submitting") : t("submit_btn")}
                <Send className="h-4 w-4" />
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
