import { Calendar, MapPin } from "lucide-react";
import { experienceData } from "@/data/experience";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="border-b border-zinc-200/80 py-20 dark:border-white/[0.08] sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="02 / Career Timeline"
          title="Engineering Experience"
          description="Over 4 years building native Android and iOS applications across banking, payments, and enterprise environments."
        />

        <div className="relative mt-14">
          {/* Vertical Timeline Rail */}
          <div
            aria-hidden="true"
            className="absolute bottom-2 left-3 top-2 w-px bg-gradient-to-b from-indigo-500/60 via-zinc-300 to-transparent dark:via-zinc-800 sm:left-4"
          />

          <div className="space-y-10">
            {experienceData.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.06}>
                <article className="relative pl-10 sm:pl-12">
                  {/* Timeline Node */}
                  <span
                    aria-hidden="true"
                    className="absolute left-[7px] top-6 flex h-3 w-3 items-center justify-center rounded-full border-2 border-indigo-500 bg-zinc-50 dark:bg-[#09090B] sm:left-[11px]"
                  >
                    <span className="h-1 w-1 rounded-full bg-indigo-500" />
                  </span>

                  <div className="group rounded-2xl border border-zinc-200/80 bg-white/75 p-6 shadow-xs transition-all duration-200 hover:border-zinc-300 hover:bg-white dark:border-white/[0.08] dark:bg-zinc-900/45 dark:hover:border-white/[0.16] dark:hover:bg-zinc-900/75 sm:p-8">
                    <div className="flex flex-col justify-between gap-3 border-b border-zinc-200/70 pb-5 dark:border-white/[0.07] sm:flex-row sm:items-start">
                      <div>
                        <p className="font-mono text-xs font-medium uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                          {item.company}
                        </p>
                        <h3 className="mt-1.5 text-xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                          {item.role}
                        </h3>
                      </div>

                      <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                        <span className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200/80 bg-zinc-50 px-2.5 py-1 dark:border-white/[0.08] dark:bg-zinc-900">
                          <Calendar className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
                          {item.period}
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200/80 bg-zinc-50 px-2.5 py-1 dark:border-white/[0.08] dark:bg-zinc-900">
                          <MapPin className="h-3.5 w-3.5 text-zinc-400" aria-hidden="true" />
                          {item.location}
                        </span>
                      </div>
                    </div>

                    <p className="mt-5 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-base">
                      {item.summary}
                    </p>

                    <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                      {item.responsibilities.map((resp, rIdx) => (
                        <li key={rIdx} className="flex items-start gap-3">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-500/80"
                          />
                          <span>{resp}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-6 flex flex-wrap gap-2">
                      {item.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-zinc-200/80 bg-zinc-50/90 px-2.5 py-1 font-mono text-xs text-zinc-700 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-zinc-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
