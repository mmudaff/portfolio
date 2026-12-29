"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDownRight,
  Download,
  MapPin,
  Smartphone,
  Sparkles,
  Terminal,
} from "lucide-react";
import { profileData } from "@/data/profile";
import { withBasePath } from "@/lib/assets";
import { cn } from "@/lib/utils";

type CodeTabId = "kotlin" | "swift" | "terminal";

interface CodeTab {
  id: CodeTabId;
  label: string;
  title: string;
  badge: string;
  lines: Array<{
    num: string;
    tokens: Array<{ text: string; tone?: "keyword" | "type" | "string" | "comment" | "accent" | "plain" }>;
  }>;
}

const CODE_TABS: CodeTab[] = [
  {
    id: "kotlin",
    label: "Android.kt",
    title: "SecureTransferUseCase.kt",
    badge: "Kotlin · Compose",
    lines: [
      {
        num: "01",
        tokens: [
          { text: "class ", tone: "keyword" },
          { text: "SecureTransferUseCase ", tone: "type" },
          { text: "@Inject ", tone: "accent" },
          { text: "constructor(", tone: "plain" },
        ],
      },
      {
        num: "02",
        tokens: [
          { text: "  private val ", tone: "keyword" },
          { text: "bankingRepo: ", tone: "plain" },
          { text: "BankingRepository,", tone: "type" },
        ],
      },
      {
        num: "03",
        tokens: [
          { text: "  private val ", tone: "keyword" },
          { text: "securityGuard: ", tone: "plain" },
          { text: "BiometricGuard", tone: "type" },
        ],
      },
      {
        num: "04",
        tokens: [{ text: ") {", tone: "plain" }],
      },
      {
        num: "05",
        tokens: [
          { text: "  suspend operator fun ", tone: "keyword" },
          { text: "invoke(req: ", tone: "plain" },
          { text: "TransferPayload", tone: "type" },
          { text: "): ", tone: "plain" },
          { text: "Result", tone: "type" },
          { text: "<Receipt> =", tone: "plain" },
        ],
      },
      {
        num: "06",
        tokens: [
          { text: "    securityGuard.verifySession().flatMap {", tone: "plain" },
        ],
      },
      {
        num: "07",
        tokens: [
          { text: "      bankingRepo.executeSignedTransfer(req)", tone: "accent" },
        ],
      },
      {
        num: "08",
        tokens: [{ text: "    }", tone: "plain" }],
      },
      {
        num: "09",
        tokens: [{ text: "}", tone: "plain" }],
      },
    ],
  },
  {
    id: "swift",
    label: "iOS.swift",
    title: "BiometricSessionView.swift",
    badge: "Swift · SwiftUI",
    lines: [
      {
        num: "01",
        tokens: [
          { text: "struct ", tone: "keyword" },
          { text: "BiometricSessionView", tone: "type" },
          { text: ": ", tone: "plain" },
          { text: "View ", tone: "type" },
          { text: "{", tone: "plain" },
        ],
      },
      {
        num: "02",
        tokens: [
          { text: "  @StateObject ", tone: "accent" },
          { text: "private var ", tone: "keyword" },
          { text: "vm = ", tone: "plain" },
          { text: "AuthViewModel()", tone: "type" },
        ],
      },
      {
        num: "03",
        tokens: [{ text: "", tone: "plain" }],
      },
      {
        num: "04",
        tokens: [
          { text: "  var ", tone: "keyword" },
          { text: "body: ", tone: "plain" },
          { text: "some ", tone: "keyword" },
          { text: "View ", tone: "type" },
          { text: "{", tone: "plain" },
        ],
      },
      {
        num: "05",
        tokens: [
          { text: "    SecureContainer(state: vm.sessionState) {", tone: "plain" },
        ],
      },
      {
        num: "06",
        tokens: [
          { text: "      await ", tone: "keyword" },
          { text: "vm.authenticateWithKeychain()", tone: "accent" },
        ],
      },
      {
        num: "07",
        tokens: [{ text: "    }", tone: "plain" }],
      },
      {
        num: "08",
        tokens: [
          { text: "    .task { ", tone: "plain" },
          { text: "await ", tone: "keyword" },
          { text: "vm.verifyIntegrity() }", tone: "plain" },
        ],
      },
      {
        num: "09",
        tokens: [{ text: "  }", tone: "plain" }],
      },
    ],
  },
  {
    id: "terminal",
    label: "env.sh",
    title: "mobile-stack --summary",
    badge: "CLI · Spec",
    lines: [
      {
        num: "$",
        tokens: [{ text: "mobile-dev --profile --stack", tone: "accent" }],
      },
      {
        num: ">",
        tokens: [
          { text: "role       ", tone: "comment" },
          { text: '"Mobile Application Developer"', tone: "string" },
        ],
      },
      {
        num: ">",
        tokens: [
          { text: "platforms  ", tone: "comment" },
          { text: "[Android (Kotlin/Compose), iOS (Swift/SwiftUI)]", tone: "plain" },
        ],
      },
      {
        num: ">",
        tokens: [
          { text: "domains    ", tone: "comment" },
          { text: "[Mobile Banking, EDC Payments, Enterprise]", tone: "plain" },
        ],
      },
      {
        num: ">",
        tokens: [
          { text: "arch       ", tone: "comment" },
          { text: '"Clean Architecture + MVVM + DI"', tone: "string" },
        ],
      },
      {
        num: ">",
        tokens: [
          { text: "security   ", tone: "comment" },
          { text: '"Biometrics · TLS Pinning · SDK Hardening"', tone: "string" },
        ],
      },
      {
        num: ">",
        tokens: [
          { text: "location   ", tone: "comment" },
          { text: '"Indonesia"', tone: "string" },
        ],
      },
      {
        num: ">",
        tokens: [
          { text: "status     ", tone: "comment" },
          { text: "READY_FOR_OPPORTUNITIES", tone: "accent" },
        ],
      },
    ],
  },
];

const TONE_CLASS: Record<string, string> = {
  keyword: "text-blue-600 dark:text-blue-400",
  type: "text-sky-700 dark:text-sky-300",
  string: "text-emerald-700 dark:text-emerald-400",
  comment: "text-zinc-500 dark:text-zinc-500",
  accent: "text-amber-600 dark:text-amber-300",
  plain: "text-zinc-800 dark:text-zinc-200",
};

export function HeroSection() {
  const [activeTab, setActiveTab] = useState<CodeTabId>("kotlin");
  const prefersReducedMotion = useReducedMotion();
  const currentTab = CODE_TABS.find((t) => t.id === activeTab) ?? CODE_TABS[0];

  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b border-zinc-200/80 pb-20 pt-14 dark:border-white/[0.08] sm:pb-28 sm:pt-20 lg:pb-32 lg:pt-24"
    >
      {/* Subtle architectural background layers */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20 dark:opacity-35"
          style={{
            backgroundImage: `url("${withBasePath("/images/backgrounds/grid-glow.webp")}")`,
          }}
        />
        <div className="bg-architectural-grid absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_center,black_25%,transparent_75%)]" />
        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  opacity: [0.35, 0.55, 0.35],
                  scale: [1, 1.04, 1],
                }
          }
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute left-1/2 top-[-140px] h-[440px] w-[760px] -translate-x-1/2 rounded-full bg-blue-500/15 blur-[120px] dark:bg-blue-500/20"
        />
        {/* Subtle technical corner coordinate lines */}
        <svg
          className="absolute right-6 top-8 hidden h-28 w-28 text-zinc-300 dark:text-zinc-800 lg:block"
          viewBox="0 0 120 120"
          fill="none"
        >
          <path d="M120 0V40M120 0H80" stroke="currentColor" strokeWidth="1" />
          <circle cx="96" cy="24" r="2" fill="currentColor" />
        </svg>
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Content */}
          <div className="lg:col-span-7">
            {/* Status Pill */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="mb-6 inline-flex flex-wrap items-center gap-2.5 rounded-full border border-zinc-200/90 bg-white/80 px-3.5 py-1.5 text-xs font-medium text-zinc-700 shadow-xs backdrop-blur-md dark:border-white/[0.1] dark:bg-zinc-900/70 dark:text-zinc-300"
            >
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span>{profileData.availability}</span>
              <span className="text-zinc-300 dark:text-zinc-700">|</span>
              <span className="inline-flex items-center gap-1 font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                <MapPin className="h-3 w-3" aria-hidden="true" />
                {profileData.location}
              </span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="text-4xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]"
            >
              {profileData.heroHeadline}
            </motion.h1>

            {/* Supporting Copy */}
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-lg"
            >
              {profileData.heroSupportingText}
            </motion.p>

            {/* Key Engineering Metadata Pills */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 flex flex-wrap items-center gap-2.5"
            >
              <span className="inline-flex items-center gap-2 rounded-lg border border-zinc-200/80 bg-white/75 px-3 py-1.5 text-xs font-medium text-zinc-700 dark:border-white/[0.08] dark:bg-zinc-900/60 dark:text-zinc-300">
                <Sparkles className="h-3.5 w-3.5 text-blue-500" aria-hidden="true" />
                {profileData.experienceYears}
              </span>
              <span className="inline-flex items-center gap-2 rounded-lg border border-zinc-200/80 bg-white/75 px-3 py-1.5 text-xs font-medium text-zinc-700 dark:border-white/[0.08] dark:bg-zinc-900/60 dark:text-zinc-300">
                <Smartphone className="h-3.5 w-3.5 text-blue-500" aria-hidden="true" />
                {profileData.specialization}
              </span>
              <span className="inline-flex items-center gap-2 rounded-lg border border-zinc-200/80 bg-white/75 px-3 py-1.5 text-xs font-medium text-zinc-700 dark:border-white/[0.08] dark:bg-zinc-900/60 dark:text-zinc-300">
                <MapPin className="h-3.5 w-3.5 text-blue-500" aria-hidden="true" />
                Location: {profileData.location}
              </span>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-xl bg-zinc-950 px-5 py-3 text-sm font-medium text-zinc-50 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-zinc-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-zinc-200"
              >
                <span>Explore My Work</span>
                <ArrowDownRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href={withBasePath(profileData.resumePath)}
                download
                className="inline-flex items-center gap-2 rounded-xl border border-zinc-300/90 bg-white/80 px-5 py-3 text-sm font-medium text-zinc-800 backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-zinc-400 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 dark:border-white/[0.12] dark:bg-zinc-900/70 dark:text-zinc-200 dark:hover:border-white/25 dark:hover:bg-zinc-900"
              >
                <Download className="h-4 w-4 text-zinc-500 dark:text-zinc-400" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </motion.div>
          </div>

          {/* Right Developer Terminal / Code Showcase */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative overflow-hidden rounded-2xl border border-zinc-200/90 bg-white/90 shadow-xl shadow-zinc-950/5 backdrop-blur-xl dark:border-white/[0.1] dark:bg-[#111114]/90 dark:shadow-black/50">
              {/* Top subtle specular highlight */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-blue-400/50 to-transparent"
              />

              {/* Window Chrome & File Tabs */}
              <div className="flex items-center justify-between border-b border-zinc-200/80 px-4 py-3 dark:border-white/[0.07]">
                <div className="hidden sm:flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                  <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                </div>

                <div role="tablist" aria-label="Code preview tabs" className="flex w-full items-center justify-between gap-1 sm:w-auto">
                  {CODE_TABS.map((tab) => {
                    const selected = tab.id === activeTab;
                    return (
                      <button
                        key={tab.id}
                        role="tab"
                        aria-selected={selected}
                        type="button"
                        onClick={() => setActiveTab(tab.id)}
                        className={cn(
                          "rounded-md px-1.5 sm:px-2.5 py-1 font-mono text-[11px] transition-colors focus-visible:outline-2 focus-visible:outline-blue-500",
                          selected
                            ? "bg-zinc-200/80 font-medium text-zinc-950 dark:bg-white/[0.1] dark:text-zinc-100"
                            : "text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200"
                        )}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Sub-header */}
              <div className="flex flex-wrap items-center gap-2 justify-between border-b border-zinc-200/60 bg-zinc-50/70 px-4 py-2 dark:border-white/[0.05] dark:bg-white/[0.02]">
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-zinc-500 dark:text-zinc-400">
                  <Terminal className="h-3 w-3 text-blue-500" aria-hidden="true" />
                  {currentTab.title}
                </span>
                <span className="rounded-md border border-zinc-200/80 bg-white px-2 py-0.5 font-mono text-[10px] text-zinc-600 dark:border-white/[0.08] dark:bg-zinc-900 dark:text-zinc-400">
                  {currentTab.badge}
                </span>
              </div>

              {/* Code Lines */}
              <div className="overflow-x-auto px-4 py-4 font-mono text-xs leading-6 sm:text-[12.5px]">
                {currentTab.lines.map((line, index) => (
                  <div key={`${currentTab.id}-${index}`} className="flex gap-2 whitespace-pre-wrap [overflow-wrap:anywhere] sm:gap-4 sm:whitespace-pre">
                    <span className="w-5 shrink-0 select-none text-right text-zinc-400 dark:text-zinc-600">
                      {line.num}
                    </span>
                    <code>
                      {line.tokens.map((token, tIdx) => (
                        <span
                          key={tIdx}
                          className={TONE_CLASS[token.tone ?? "plain"]}
                        >
                          {token.text}
                        </span>
                      ))}
                    </code>
                  </div>
                ))}
                <div className="mt-1 flex items-center gap-4">
                  <span className="w-5 select-none text-right text-zinc-400 dark:text-zinc-600">
                    ~
                  </span>
                  <span
                    aria-hidden="true"
                    className="inline-block h-4 w-2 animate-pulse rounded-[1px] bg-blue-500/80"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
