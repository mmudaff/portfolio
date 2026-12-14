export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  responsibilities: string[];
  technologies: string[];
}

/**
 * Editable placeholder career timeline.
 * Replace company names, employment dates, and responsibilities with your own history.
 */
export const experienceData: ExperienceItem[] = [
  {
    id: "exp-1",
    company: "PT BAYU SINERGI SOLUSI",
    role: "Mobile Application Developer (Android & iOS)",
    period: "2021 — Present",
    location: "Indonesia",
    summary:
      "Building and maintaining native mobile banking experiences with a focus on security, modular architecture, and reliable financial transactions.",
    responsibilities: [
      "Developed and maintained mobile banking applications across native Android and iOS platforms.",
      "Implemented native Android features using Kotlin, Jetpack Compose, and Android XML.",
      "Developed iOS features using Swift and SwiftUI following clean modular patterns.",
      "Integrated banking APIs, biometric authentication, and third-party security SDKs.",
      "Implemented application protection mechanisms and hardened sensitive client workflows.",
    ],
    technologies: [
      "Kotlin",
      "Jetpack Compose",
      "Android XML",
      "Swift",
      "SwiftUI",
      "Firebase",
      "Hilt"
    ],
  },
  {
    id: "exp-2",
    company: "PT BASOMI INSURANCE",
    role: "Mobile Developer",
    period: "2021 — 2023",
    location: "Indonesia",
    summary:
      "Developed enterprise insurance applications focused on policy management, customer services, and seamless integration with backend insurance systems.",
    responsibilities: [
      "Developed native Android and iOS insurance application features using Kotlin and Swift.",
      "Implemented insurance workflows covering policy information, customer data, claims, and premium-related services.",
      "Integrated REST APIs to ensure reliable data exchange and synchronization with backend insurance systems.",
      "Improved application stability, performance, and user experience through code optimization and robust error handling.",
      "Collaborated with backend, QA, and product teams to deliver secure and reliable insurance application features.",
    ],
    technologies: [
      "Kotlin",
      "Jetpack Compose",
      "Android XML",
      "Swift",
      "SwiftUI",
      "Firebase",
      "Hilt",
    ],
  },
  {
    id: "exp-3",
    company: "Badan Perencanaan Pembangunan Daerah Provinsi Jawa Barat",
    role: "Web Developer (Intern)",
    period: "2019 — 2020",
    location: "Indonesia",
    summary: "Developed responsive web survey applications and landing pages with a focus on user experience, data collection, and seamless backend integration.",
    responsibilities: [
      "Built responsive web survey interfaces and reusable UI components using modern frontend technologies.",
      "Developed interactive survey forms with structured data validation and submission workflows.",
      "Designed and implemented responsive landing pages optimized for accessibility and cross-device compatibility.",
      "Integrated RESTful APIs to support survey data submission, retrieval, and synchronization.",
      "Improved frontend performance, maintainability, and overall user experience.",
    ],
    technologies: ["HTML", "CSS", "JavaScript", "REST API", "Git"],
  },
];
