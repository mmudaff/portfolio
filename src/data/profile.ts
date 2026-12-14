export interface ProfileData {
  name: string;
  initials: string;
  role: string;
  availability: string;
  experienceYears: string;
  specialization: string;
  location: string;
  profileImage: string;
  heroHeadline: string;
  heroSupportingText: string;
  aboutTitle: string;
  aboutParagraphs: string[];
  aboutHighlights: {
    title: string;
    description: string;
    icon: "android" | "ios" | "fintech" | "architecture" | "performance";
  }[];
  contactTitle: string;
  contactDescription: string;
  email: string;
  linkedinUrl: string;
  githubUrl: string;
  resumePath: string;
  footerTagline: string;
}

/**
 * Centralized personal information.
 * Edit the values below to customize your portfolio details, contact links, and bio.
 */
export const profileData: ProfileData = {
  name: "Daffa Nugraha",
  initials: "DZ",
  role: "Mobile Application Developer",
  availability: "Available for opportunities",
  experienceYears: "5+ Years of Experience",
  specialization: "Android & iOS Developer",
  location: "Indonesia",
  profileImage: "/images/profile/mmudaff.jpg",
  heroHeadline: "Building Digital Experiences Through Code.",
  heroSupportingText:
    "Android and iOS Apps Development Practitioner for more than 5 years, Specialized in Mobile Banking and IT Banking Surrounding.",
  aboutTitle: "A Little About Me",
  aboutParagraphs: [
    "I'm a software engineer with over 5 years of experience developing mobile applications, particularly in the banking and enterprise sectors.",
    "My expertise spans native Android and iOS development, building applications with modern architectures, integrating third-party SDKs, and solving complex engineering challenges.",
    "I enjoy turning complex requirements into clean, maintainable, and reliable software.",
  ],
  aboutHighlights: [
    {
      title: "Native Android Development",
      description: "Kotlin, Jetpack Compose, Android XML, Hilt, and resilient lifecycle-aware architectures.",
      icon: "android",
    },
    {
      title: "Native iOS Development",
      description: "Swift, SwiftUI, UIKit, and Apple ecosystem frameworks crafted for fluid native UX.",
      icon: "ios",
    },
    {
      title: "Banking & Financial Technology",
      description: "High-trust financial flows, biometric authentication, and runtime application security.",
      icon: "fintech",
    },
    {
      title: "Software Architecture",
      description: "Clean Architecture, MVVM, modularization, and maintainable dependency boundaries.",
      icon: "architecture",
    },
    {
      title: "Performance Optimization",
      description: "Smooth frame rendering, memory efficiency, and reliable offline-capable networking.",
      icon: "performance",
    },
  ],
  contactTitle: "Let's Build Something Great Together.",
  contactDescription:
    "I'm always interested in discussing interesting projects, engineering challenges, and new opportunities.",
  // Editable placeholder contact details
  email: "muhammdaffa13@gmail.com",
  linkedinUrl: "https://www.linkedin.com/in/muhammad-daffa-dhiyaulhaq-nugraha-96a42121a/",
  githubUrl: "https://github.com/mmudaff",
  resumePath: "/resume/resume.pdf",
  footerTagline: "Designed & Built with passion and code.",
};
