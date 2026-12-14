import {
  Blocks,
  Box,
  Braces,
  Code2,
  Cpu,
  Gauge,
  GitBranch,
  Globe,
  Layers,
  Lock,
  Network,
  Package,
  Send,
  Smartphone,
  Terminal,
  Wrench,
} from "lucide-react";
import type { SkillItem } from "@/data/skills";
import { withBasePath } from "@/lib/assets";

interface SkillIconProps {
  item: SkillItem;
  className?: string;
}

export function SkillIcon({ item, className = "h-4 w-4" }: SkillIconProps) {
  if (item.svgPath) {
    const url = withBasePath(item.svgPath);
    return (
      <span
        aria-hidden="true"
        className={`inline-block shrink-0 bg-current ${className}`}
        style={{
          maskImage: `url("${url}")`,
          WebkitMaskImage: `url("${url}")`,
          maskRepeat: "no-repeat",
          WebkitMaskRepeat: "no-repeat",
          maskPosition: "center",
          WebkitMaskPosition: "center",
          maskSize: "contain",
          WebkitMaskSize: "contain",
        }}
      />
    );
  }

  switch (item.iconKey) {
    case "java":
      return <Code2 className={className} aria-hidden="true" />;
    case "xml":
      return <Braces className={className} aria-hidden="true" />;
    case "hilt":
    case "di":
      return <Blocks className={className} aria-hidden="true" />;
    case "api":
      return <Network className={className} aria-hidden="true" />;
    case "uikit":
      return <Smartphone className={className} aria-hidden="true" />;
    case "urlsession":
      return <Globe className={className} aria-hidden="true" />;
    case "cocoapods":
      return <Package className={className} aria-hidden="true" />;
    case "github":
      return <GitBranch className={className} aria-hidden="true" />;
    case "postman":
      return <Send className={className} aria-hidden="true" />;
    case "mvvm":
      return <Layers className={className} aria-hidden="true" />;
    case "clean":
      return <Box className={className} aria-hidden="true" />;
    case "security":
      return <Lock className={className} aria-hidden="true" />;
    case "performance":
      return <Gauge className={className} aria-hidden="true" />;
    case "androidstudio":
    case "xcode":
      return <Terminal className={className} aria-hidden="true" />;
    case "gradle":
      return <Cpu className={className} aria-hidden="true" />;
    default:
      return <Wrench className={className} aria-hidden="true" />;
  }
}
