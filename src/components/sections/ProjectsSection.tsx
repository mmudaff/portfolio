"use client";

import { useState } from "react";
import { ArrowUpRight, Smartphone } from "lucide-react";
import { projectsData, type ProjectItem } from "@/data/projects";
import { AssetImage } from "@/components/ui/AssetImage";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectModal } from "@/components/sections/ProjectModal";

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <section
      id="projects"
      className="border-b border-zinc-200/80 py-20 dark:border-white/[0.08] sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="03 / Selected Work"
          title="Featured Projects"
          description="Production-grade mobile systems spanning dual-platform consumer banking, dedicated payment terminals, and enterprise field workflows."
        />

        <div className="mt-14 space-y-10">
          {projectsData.map((project, idx) => {
            const isEven = idx % 2 === 1;
            return (
              <Reveal key={project.id} delay={idx * 0.06}>
                <article className="group relative overflow-hidden rounded-3xl border border-zinc-200/90 bg-white/80 shadow-sm transition-all duration-300 hover:border-zinc-300 hover:shadow-xl hover:shadow-zinc-950/5 dark:border-white/[0.08] dark:bg-[#111114]/85 dark:hover:border-white/[0.16] dark:hover:shadow-black/50">
                  {/* Subtle specular top line */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-400/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  />

                  <div className="grid items-center gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:gap-10">
                    {/* Portrait Mobile Preview Stage */}
                    <div
                      className={
                        isEven
                          ? "lg:order-2 lg:col-span-5"
                          : "lg:order-1 lg:col-span-5"
                      }
                    >
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        aria-label={`Inspect ${project.title} screenshots and architecture`}
                        className="relative flex w-full items-center justify-center overflow-hidden rounded-2xl border border-zinc-200/80 bg-zinc-100/60 px-6 py-8 text-left transition-colors hover:border-zinc-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 dark:border-white/[0.08] dark:bg-white/[0.02] dark:hover:border-white/[0.16] sm:py-10"
                      >
                        {/* Subtle radial backdrop glow */}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(99,102,241,0.12),transparent_65%)]"
                        />

                        {/* Portrait Phone Frame (hugs exact image aspect ratio) */}
                        <div className="relative overflow-hidden rounded-[26px] border border-zinc-300/90 shadow-2xl shadow-zinc-950/15 ring-1 ring-black/5 transition-transform duration-500 ease-out group-hover:-translate-y-1 group-hover:scale-[1.02] dark:border-white/[0.14] dark:shadow-black/60 dark:ring-white/[0.06]">
                          <AssetImage
                            src={project.thumbnail}
                            alt={`${project.title} portrait preview`}
                            loading="lazy"
                            className="block max-h-[420px] w-auto max-w-[230px] object-contain sm:max-w-[250px]"
                          />
                        </div>

                        <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-zinc-300/80 bg-white/85 px-3 py-1 font-mono text-[11px] text-zinc-700 backdrop-blur-md dark:border-white/15 dark:bg-zinc-950/85 dark:text-zinc-200">
                          <span>{project.screenshots.length} Previews</span>
                          <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                        </span>
                      </button>
                    </div>

                    {/* Details */}
                    <div
                      className={
                        isEven
                          ? "lg:order-1 lg:col-span-7"
                          : "lg:order-2 lg:col-span-7"
                      }
                    >
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-500/25 bg-indigo-500/10 px-3 py-1 font-mono text-[11px] font-medium text-indigo-700 dark:text-indigo-300">
                          <Smartphone className="h-3 w-3" aria-hidden="true" />
                          {project.platforms}
                        </span>
                        <span className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
                          {project.category}
                        </span>
                      </div>

                      <h3 className="mt-4 text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50 sm:text-[1.75rem]">
                        {project.title}
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">
                        {project.shortDescription}
                      </p>

                      {/* Key Contributions Preview */}
                      <div className="mt-5">
                        <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                          Key Contributions
                        </p>
                        <ul className="mt-2.5 space-y-2 text-sm text-zinc-700 dark:text-zinc-300">
                          {project.keyContributions.slice(0, 3).map((item, cIdx) => (
                            <li key={cIdx} className="flex items-start gap-2.5">
                              <span
                                aria-hidden="true"
                                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500/80"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Tech Stack */}
                      <div className="mt-6 flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-lg border border-zinc-200/80 bg-zinc-50 px-2.5 py-1 font-mono text-xs text-zinc-700 dark:border-white/[0.08] dark:bg-white/[0.04] dark:text-zinc-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {/* View Details Interaction */}
                      <div className="mt-7">
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="inline-flex items-center gap-2 rounded-xl border border-zinc-300/90 bg-zinc-950 px-4 py-2.5 text-sm font-medium text-zinc-50 transition-all duration-200 hover:-translate-y-0.5 hover:bg-zinc-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 dark:border-white/[0.12] dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-white"
                        >
                          <span>View Details</span>
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
