import {
  Blocks, Box, CodeXml, Gauge, Globe, Layers, Network, Package,
  PanelsTopLeft, ShieldCheck, Smartphone, Workflow, type LucideIcon,
} from "lucide-react";
import type { SkillItem } from "@/data/skills";
import { withBasePath } from "@/lib/assets";

type IconSpec = string | [LucideIcon, string];

const icons: Record<SkillItem["iconKey"], IconSpec> = {
  kotlin: "kotlin",
  java: "java",
  compose: "jetpackcompose",
  firebase: "firebase",
  gradle: "gradle",
  swift: "swift",
  git: "git",
  github: "github",
  androidstudio: "androidstudio",
  xcode: "xcode",
  postman: "postman",
  figma: "figma",
  xml: [CodeXml, "text-emerald-600 dark:text-emerald-400"],
  hilt: [Blocks, "text-indigo-600 dark:text-indigo-400"],
  api: [Network, "text-cyan-600 dark:text-cyan-400"],
  swiftui: [PanelsTopLeft, "text-blue-500 dark:text-blue-400"],
  uikit: [Smartphone, "text-indigo-500 dark:text-indigo-400"],
  urlsession: [Globe, "text-sky-600 dark:text-sky-400"],
  cocoapods: [Package, "text-red-500 dark:text-red-400"],
  mvvm: [Layers, "text-blue-600 dark:text-blue-400"],
  clean: [Box, "text-violet-600 dark:text-violet-400"],
  di: [Workflow, "text-pink-600 dark:text-pink-400"],
  security: [ShieldCheck, "text-emerald-600 dark:text-emerald-400"],
  performance: [Gauge, "text-orange-600 dark:text-orange-400"],
};

export function SkillIcon({ item }: { item: SkillItem }) {
  const icon = icons[item.iconKey];
  if (typeof icon === "string") {
    const contrast = icon === "github" || icon === "gradle";
    return (
      // Static SVGs retain their original colors and GitHub Pages base path.
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={withBasePath(`/images/technologies/devicon/${icon}.svg`)}
        alt=""
        width={20}
        height={20}
        className={`size-5 shrink-0 object-contain ${contrast ? "dark:invert" : ""}`}
      />
    );
  }

  const [Icon, color] = icon;
  return <Icon aria-hidden="true" className={`size-5 shrink-0 ${color}`} />;
}
