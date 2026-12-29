export interface SkillItem {
  name: string;
  iconKey:
    | "kotlin"
    | "java"
    | "compose"
    | "xml"
    | "hilt"
    | "firebase"
    | "api"
    | "gradle"
    | "swift"
    | "swiftui"
    | "uikit"
    | "urlsession"
    | "cocoapods"
    | "git"
    | "github"
    | "androidstudio"
    | "xcode"
    | "postman"
    | "figma"
    | "mvvm"
    | "clean"
    | "di"
    | "security"
    | "performance";
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  accent: "blue" | "sky" | "emerald" | "zinc";
  items: SkillItem[];
}

export const skillsData: SkillCategory[] = [
  {
    id: "android",
    title: "Android",
    subtitle: "Native platform & modern UI toolkit",
    accent: "emerald",
    items: [
      { name: "Kotlin", iconKey: "kotlin" },
      { name: "Java", iconKey: "java" },
      { name: "Jetpack Compose", iconKey: "compose" },
      { name: "Android XML", iconKey: "xml" },
      { name: "Hilt", iconKey: "hilt" },
      { name: "Firebase", iconKey: "firebase" },
      { name: "REST API", iconKey: "api" },
      { name: "Gradle", iconKey: "gradle" },
    ],
  },
  {
    id: "ios",
    title: "iOS",
    subtitle: "Apple ecosystem & declarative UI",
    accent: "sky",
    items: [
      { name: "Swift", iconKey: "swift" },
      { name: "SwiftUI", iconKey: "swiftui" },
      { name: "UIKit", iconKey: "uikit" },
      { name: "URLSession", iconKey: "urlsession" },
      { name: "CocoaPods", iconKey: "cocoapods" },
    ],
  },
  {
    id: "tools",
    title: "Tools & Engineering",
    subtitle: "Daily workflow, debugging & design handoff",
    accent: "zinc",
    items: [
      { name: "Git", iconKey: "git" },
      { name: "GitHub", iconKey: "github" },
      { name: "Android Studio", iconKey: "androidstudio" },
      { name: "Xcode", iconKey: "xcode" },
      { name: "Postman", iconKey: "postman" },
      { name: "Figma", iconKey: "figma" },
    ],
  },
  {
    id: "architecture",
    title: "Architecture & Concepts",
    subtitle: "System design, security & reliability",
    accent: "blue",
    items: [
      { name: "MVVM", iconKey: "mvvm" },
      { name: "Clean Architecture", iconKey: "clean" },
      { name: "Dependency Injection", iconKey: "di" },
      { name: "API Integration", iconKey: "api" },
      { name: "Mobile Application Security", iconKey: "security" },
      { name: "Performance Optimization", iconKey: "performance" },
    ],
  },
];
