import { Cpu, Gauge, Layers, ShieldCheck, Smartphone } from "lucide-react";
import { profileData, type ProfileData } from "@/data/profile";
import { AssetImage } from "@/components/ui/AssetImage";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

function renderHighlightIcon(icon: ProfileData["aboutHighlights"][number]["icon"]) {
  const cls = "h-4 w-4 text-indigo-600 dark:text-indigo-400";
  switch (icon) {
    case "android":
      return <Smartphone className={cls} aria-hidden="true" />;
    case "ios":
      return <Cpu className={cls} aria-hidden="true" />;
    case "fintech":
      return <ShieldCheck className={cls} aria-hidden="true" />;
    case "architecture":
      return <Layers className={cls} aria-hidden="true" />;
    case "performance":
      return <Gauge className={cls} aria-hidden="true" />;
  }
}

export function AboutSection() {
  return (
    <section
      id="about"
      className="border-b border-zinc-200/80 py-20 dark:border-white/[0.08] sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="01 / Overview"
          title={profileData.aboutTitle}
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Profile Card & Bio */}
          <Reveal className="lg:col-span-6">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
              <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-2xl border border-zinc-200/90 bg-zinc-900 shadow-sm dark:border-white/[0.1] sm:h-32 sm:w-32">
                <AssetImage
                  src={profileData.profileImage}
                  alt={`${profileData.name} profile portrait`}
                  loading="eager"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="space-y-2">
                <p className="text-lg font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                  {profileData.name}
                </p>
                <p className="text-sm font-medium text-indigo-600 dark:text-indigo-400">
                  {profileData.role}
                </p>
                <div className="flex flex-wrap gap-2 pt-1 font-mono text-xs text-zinc-500 dark:text-zinc-400">
                  <span className="rounded-md border border-zinc-200/80 bg-white/70 px-2.5 py-1 dark:border-white/[0.08] dark:bg-zinc-900/60">
                    {profileData.experienceYears}
                  </span>
                  <span className="rounded-md border border-zinc-200/80 bg-white/70 px-2.5 py-1 dark:border-white/[0.08] dark:bg-zinc-900/60">
                    {profileData.location}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-8 space-y-4 text-base leading-relaxed text-zinc-600 dark:text-zinc-400">
              {profileData.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </Reveal>

          {/* Right: Engineering Focus Areas */}
          <div className="grid gap-3.5 sm:grid-cols-2 lg:col-span-6 lg:grid-cols-1">
            {profileData.aboutHighlights.map((highlight, idx) => (
              <Reveal key={highlight.title} delay={idx * 0.05}>
                <div className="group flex items-start gap-4 rounded-2xl border border-zinc-200/80 bg-white/70 p-4 transition-all duration-200 hover:border-zinc-300 hover:bg-white dark:border-white/[0.08] dark:bg-zinc-900/45 dark:hover:border-white/[0.16] dark:hover:bg-zinc-900/75">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-zinc-200/80 bg-zinc-50 transition-colors group-hover:border-indigo-500/30 dark:border-white/[0.08] dark:bg-zinc-900">
                    {renderHighlightIcon(highlight.icon)}
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-zinc-950 dark:text-zinc-100">
                      {highlight.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {highlight.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
