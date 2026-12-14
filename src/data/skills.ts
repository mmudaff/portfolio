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
  svgPath?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  accent: "indigo" | "sky" | "emerald" | "zinc";
  items: SkillItem[];
}

export const skillsData: SkillCategory[] = [
  {
    id: "android",
    title: "Android",
    subtitle: "Native platform & modern UI toolkit",
    accent: "emerald",
    items: [
      { name: "Kotlin", iconKey: "kotlin", svgPath: "/images/technologies/kotlin.svg" },
      { name: "Java", iconKey: "java" },
      { name: "Jetpack Compose", iconKey: "compose", svgPath: "/images/technologies/android.svg" },
      { name: "Android XML", iconKey: "xml" },
      { name: "Hilt", iconKey: "hilt" },
      { name: "Firebase", iconKey: "firebase", svgPath: "/images/technologies/firebase.svg" },
      { name: "REST API", iconKey: "api" },
      { name: "Gradle", iconKey: "gradle", svgPath: "/images/technologies/gradle.svg" },
    ],
  },
  {
    id: "ios",
    title: "iOS",
    subtitle: "Apple ecosystem & declarative UI",
    accent: "sky",
    items: [
      { name: "Swift", iconKey: "swift", svgPath: "/images/technologies/swift.svg" },
      { name: "SwiftUI", iconKey: "swiftui", svgPath: "/images/technologies/apple.svg" },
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
      { name: "Git", iconKey: "git", svgPath: "/images/technologies/git.svg" },
      { name: "GitHub", iconKey: "github" },
      { name: "Android Studio", iconKey: "androidstudio", svgPath: "/images/technologies/android.svg" },
      { name: "Xcode", iconKey: "xcode", svgPath: "/images/technologies/apple.svg" },
      { name: "Postman", iconKey: "postman" },
      { name: "Figma", iconKey: "figma", svgPath: "/images/technologies/figma.svg" },
    ],
  },
  {
    id: "architecture",
    title: "Architecture & Concepts",
    subtitle: "System design, security & reliability",
    accent: "indigo",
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
