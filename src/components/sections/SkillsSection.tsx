import { skillsData, type SkillCategory } from "@/data/skills";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SkillIcon } from "@/components/ui/SkillIcon";
import { cn } from "@/lib/utils";

const ACCENT_DOT: Record<SkillCategory["accent"], string> = {
  emerald: "bg-emerald-500",
  sky: "bg-sky-500",
  zinc: "bg-zinc-400",
  indigo: "bg-indigo-500",
};

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="border-b border-zinc-200/80 py-20 dark:border-white/[0.08] sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="04 / Capabilities"
          title="Technical Skills"
          description="Core technologies, native platform toolkits, engineering workflows, and architectural disciplines."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {skillsData.map((category, idx) => (
            <Reveal key={category.id} delay={idx * 0.05}>
              <div className="flex h-full flex-col rounded-2xl border border-zinc-200/85 bg-white/75 p-6 transition-colors duration-200 hover:border-zinc-300 dark:border-white/[0.08] dark:bg-zinc-900/45 dark:hover:border-white/[0.15] sm:p-7">
                <div className="flex items-start justify-between gap-4 border-b border-zinc-200/70 pb-4 dark:border-white/[0.07]">
                  <div>
                    <div className="flex items-center gap-2.5">
                      <span
                        aria-hidden="true"
                        className={cn("h-2 w-2 rounded-full", ACCENT_DOT[category.accent])}
                      />
                      <h3 className="text-lg font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                        {category.title}
                      </h3>
                    </div>
                    <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                      {category.subtitle}
                    </p>
                  </div>

                  <span className="font-mono text-xs text-zinc-400 dark:text-zinc-500">
                    {String(category.items.length).padStart(2, "0")}
                  </span>
                </div>

                <ul className="mt-5 flex flex-wrap gap-2.5">
                  {category.items.map((item) => (
                    <li
                      key={item.name}
                      className="group inline-flex items-center gap-2 rounded-xl border border-zinc-200/80 bg-zinc-50/80 px-3.5 py-2 text-sm font-medium text-zinc-800 transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-500/35 hover:bg-white hover:text-zinc-950 dark:border-white/[0.08] dark:bg-white/[0.03] dark:text-zinc-200 dark:hover:border-indigo-400/35 dark:hover:bg-white/[0.06] dark:hover:text-white"
                    >
                      <SkillIcon
                        item={item}
                        className="h-4 w-4 text-zinc-500 transition-colors group-hover:text-indigo-500 dark:text-zinc-400 dark:group-hover:text-indigo-400"
                      />
                      <span>{item.name}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
