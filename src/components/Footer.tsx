import { profileData } from "@/data/profile";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-zinc-200/80 bg-zinc-50/70 py-10 dark:border-white/[0.08] dark:bg-[#09090B]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
        <div className="flex flex-col gap-1">
          <p className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
            {profileData.name}
          </p>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            &copy; {currentYear} {profileData.name}. All rights reserved.
          </p>
        </div>
        <p className="font-mono text-xs text-zinc-500 dark:text-zinc-400">
          {profileData.footerTagline}
        </p>
      </div>
    </footer>
  );
}
