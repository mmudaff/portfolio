"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, ChevronLeft, ChevronRight, Layers, X } from "lucide-react";
import type { ProjectItem } from "@/data/projects";
import { AssetImage } from "@/components/ui/AssetImage";
import { cn } from "@/lib/utils";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

function ProjectModalContent({
  project,
  onClose,
}: {
  project: ProjectItem;
  onClose: () => void;
}) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "ArrowRight") {
        setActiveIndex((prev) => (prev + 1) % project.screenshots.length);
      } else if (event.key === "ArrowLeft") {
        setActiveIndex(
          (prev) => (prev - 1 + project.screenshots.length) % project.screenshots.length
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  const currentScreenshot = project.screenshots[activeIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        onClick={onClose}
        className="fixed inset-0 bg-zinc-950/75 backdrop-blur-sm"
      />

      {/* Modal Surface */}
      <motion.div
        initial={{ opacity: 0, scale: 0.97, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97, y: 12 }}
        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-zinc-200/80 bg-white shadow-2xl dark:border-white/[0.12] dark:bg-[#111114]"
      >
        {/* Header */}
        <div className="sticky top-0 z-20 flex items-center justify-between border-b border-zinc-200/80 bg-white/90 px-6 py-4 backdrop-blur-md dark:border-white/[0.08] dark:bg-[#111114]/90">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              {project.category} · {project.platforms}
            </p>
            <h3
              id="project-modal-title"
              className="mt-0.5 text-lg font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-xl"
            >
              {project.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-zinc-200/80 bg-zinc-50 text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-950 focus-visible:outline-2 focus-visible:outline-indigo-500 dark:border-white/[0.1] dark:bg-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-white"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-8 p-6 sm:p-8">
          {/* Portrait Screenshot Gallery */}
          {currentScreenshot ? (
            <div className="space-y-3">
              <div className="relative flex items-center justify-center overflow-hidden rounded-xl border border-zinc-200/80 bg-zinc-100/60 px-12 py-6 dark:border-white/[0.08] dark:bg-white/[0.02] sm:px-16 sm:py-8">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(99,102,241,0.12),transparent_65%)]"
                />

                <div className="relative overflow-hidden rounded-[26px] border border-zinc-300/90 shadow-2xl shadow-zinc-950/15 dark:border-white/[0.14] dark:shadow-black/60">
                  <AssetImage
                    src={currentScreenshot.src}
                    alt={currentScreenshot.alt}
                    loading="eager"
                    className="block max-h-[60vh] w-auto max-w-full object-contain sm:max-h-[480px]"
                  />
                </div>

                {project.screenshots.length > 1 ? (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveIndex(
                          (prev) =>
                            (prev - 1 + project.screenshots.length) %
                            project.screenshots.length
                        )
                      }
                      aria-label="Previous screenshot"
                      className="absolute left-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-zinc-300/80 bg-white/90 text-zinc-800 backdrop-blur-md transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-indigo-500 dark:border-white/15 dark:bg-zinc-900/85 dark:text-zinc-100 dark:hover:bg-zinc-800 sm:left-5"
                    >
                      <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveIndex(
                          (prev) => (prev + 1) % project.screenshots.length
                        )
                      }
                      aria-label="Next screenshot"
                      className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-zinc-300/80 bg-white/90 text-zinc-800 backdrop-blur-md transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-indigo-500 dark:border-white/15 dark:bg-zinc-900/85 dark:text-zinc-100 dark:hover:bg-zinc-800 sm:right-5"
                    >
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </>
                ) : null}
              </div>

              <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
                <p className="font-mono text-xs text-zinc-600 dark:text-zinc-400">
                  {currentScreenshot.caption}
                </p>
                <div className="flex items-center gap-2">
                  {project.screenshots.map((shot, idx) => (
                    <button
                      key={shot.src}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`View screenshot ${idx + 1}`}
                      className={cn(
                        "h-2 rounded-full transition-all",
                        idx === activeIndex
                          ? "w-6 bg-indigo-500"
                          : "w-2 bg-zinc-300 hover:bg-zinc-400 dark:bg-zinc-700 dark:hover:bg-zinc-600"
                      )}
                    />
                  ))}
                </div>
              </div>
            </div>
          ) : null}

          {/* Overview & Architecture */}
          <div className="grid gap-8 md:grid-cols-12">
            <div className="space-y-4 md:col-span-7">
              <h4 className="text-sm font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                Overview
              </h4>
              <p className="text-sm leading-relaxed text-zinc-700 dark:text-zinc-300 sm:text-base">
                {project.fullDescription}
              </p>

              <h4 className="pt-2 text-sm font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                Key Contributions
              </h4>
              <ul className="space-y-2.5 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                {project.keyContributions.map((contribution, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-indigo-500"
                      aria-hidden="true"
                    />
                    <span>{contribution}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-6 md:col-span-5">
              <div className="rounded-xl border border-zinc-200/80 bg-zinc-50/80 p-5 dark:border-white/[0.08] dark:bg-zinc-900/60">
                <h4 className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  <Layers className="h-3.5 w-3.5 text-indigo-500" aria-hidden="true" />
                  Architecture Highlights
                </h4>
                <ul className="mt-3 space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
                  {project.architectureHighlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-indigo-500"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                  Technology Stack
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-zinc-200/80 bg-zinc-50 px-2.5 py-1 font-mono text-xs text-zinc-700 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  return (
    <AnimatePresence>
      {project ? (
        <ProjectModalContent key={project.id} project={project} onClose={onClose} />
      ) : null}
    </AnimatePresence>
  );
}
