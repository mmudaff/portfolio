export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  platforms: string;
  shortDescription: string;
  fullDescription: string;
  thumbnail: string;
  screenshots: ProjectScreenshot[];
  technologies: string[];
  keyContributions: string[];
  architectureHighlights: string[];
}

/**
 * Editable featured projects data.
 * Screenshots are loaded locally from /public/images/projects/<slug>/.
 */
export const projectsData: ProjectItem[] = [
  {
    id: "proj-mobile-banking",
    slug: "mobile-banking",
    title: "Betang Mobile",
    category: "FinTech · Native Mobile",
    platforms: "Android & iOS",
    shortDescription:
      "Dual-platform native banking application engineered for secure account management, biometric authentication, and resilient banking API integration.",
    fullDescription:
      "A comprehensive native mobile banking client built for Android and iOS. Designed with Clean Architecture and MVVM to separate domain rules from UI layers, ensuring predictable state management across authentication, account overview, and transaction signing flows.",
    thumbnail: "/images/projects/mobile-banking/betang_thumbnail.png",
    screenshots: [
      {
        src: "/images/projects/mobile-banking/betang1.png",
        alt: "Mobile Banking Account Core placeholder preview",
        caption: "Account Overview & Modular Clean Architecture Core",
      },
      {
        src: "/images/projects/mobile-banking/betang2.png",
        alt: "Mobile Banking Biometric Authentication placeholder preview",
        caption: "Biometric Authentication, TLS Pinning & Runtime Protection",
      },
      {
        src: "/images/projects/mobile-banking/betang3.png",
        alt: "Mobile Banking Transaction Flow placeholder preview",
        caption: "Transaction Signing & Idempotent Banking API Pipeline",
      },
    ],
    technologies: [
      "Kotlin",
      "Jetpack Compose",
      "Android XML",
      "Swift",
      "SwiftUI",
      "Banking API Integration",
      "Secure Authentication",
    ],
    keyContributions: [
      "Integrated banking REST APIs with token lifecycle handling, structured error mapping, and certificate pinning.",
      "Implemented secure biometric authentication backed by platform Keystore and iOS Keychain storage.",
      "Integrated security SDKs and runtime application protection checks to harden transaction workflows.",
    ],
    architectureHighlights: [
      "Clean Architecture & MVVM separation",
      "Hardware-backed cryptographic key storage",
      "Unified native feature parity across Android & iOS",
    ],
  },

  {
    id: "proj-kasir",
    slug: "kasir",
    title: "Kasir Merchant",
    category: "Business · Merchant POS",
    platforms: "Android",
    shortDescription:
      "A comprehensive Android-based Point of Sale (POS) application designed to streamline merchant operations, product management, outlet administration, table management, and daily sales transactions.",
    fullDescription:
      "A native Android merchant application designed to simplify and centralize business operations across multiple outlets. The application provides comprehensive tools for managing products, categories, inventory, outlet configurations, dining tables, orders, payment transactions, and sales reports. Built to support efficient cashier workflows and provide merchants with better visibility and control over their daily business activities.",
    thumbnail: "/images/projects/kasir/kasir2.jpg",
    screenshots: [
      {
        src: "/images/projects/kasir/kasir1.jpg",
        alt: "Merchant Dashboard and Business Overview",
        caption: "Merchant Dashboard & Business Performance Overview",
      },
      {
        src: "/images/projects/kasir/kasir2.jpg",
        alt: "Product and Category Management",
        caption: "Product Catalog, Category & Inventory Management",
      },
      {
        src: "/images/projects/kasir/kasir3.jpg",
        alt: "Outlet and Table Management",
        caption: "Multi-Outlet Configuration & Dining Table Management",
      },
      {
        src: "/images/projects/kasir/kasir4.jpg",
        alt: "Cashier and Transaction Management",
        caption: "Order Processing, Cashier Workflow & Payment Transactions",
      }
    ],
    technologies: [
      "Kotlin",
      "Android XML",
      "REST API",
      "MVVM Architecture",
      "Hilt",
      "Coroutines",
      "Firebase",
      "Git",
    ],
    keyContributions: [
      "Developed native Android application features for managing merchant business operations and cashier workflows.",
      "Implemented product catalog management, including product creation, editing, categorization, pricing, and inventory administration.",
      "Built outlet management features to support centralized business administration and multiple store locations.",
      "Implemented dining table management and table assignment workflows for restaurant and food service operations.",
      "Developed order management and cashier transaction flows to support efficient order processing and payment handling.",
      "Integrated RESTful APIs for synchronizing merchant data, product catalogs, outlet configurations, and transaction records.",
      "Implemented transaction history and sales reporting features to provide merchants with visibility into business performance.",
      "Built reusable UI components and maintained application architecture to improve code maintainability and development efficiency.",
    ],
    architectureHighlights: [
      "MVVM architecture with separation of UI and business logic",
      "Reusable components for merchant and cashier workflows",
      "Centralized REST API integration and data synchronization",
      "Dependency injection using Hilt",
      "Asynchronous operations using Kotlin Coroutines",
      "Modular feature organization for scalable merchant operations",
    ],
  },

  {
    id: "ditjen-sda",
    slug: "ditjen-sda",
    title: "LMS Dashboard",
    category: "Government · Budget Monitoring",
    platforms: "Android / iOS",
    shortDescription:
      "Native mobile monitoring platform for the Directorate General of Water Resources (Ditjen SDA), providing budget oversight, allocation tracking, and financial realization monitoring across government programs and infrastructure projects.",
    fullDescription:
      "An enterprise mobile application developed to support budget monitoring and financial oversight within the Directorate General of Water Resources (Ditjen SDA). The platform provides access to budget allocation data, estimated budget ceilings (pagu), financial realization, budget absorption, and activity progress across organizational units and infrastructure programs. Designed to help stakeholders monitor budget utilization, evaluate financial performance, and access operational reports through an integrated mobile interface.",
    thumbnail: "/images/projects/lms-dashboard/LMS Main.png",
    screenshots: [
      {
        src: "/images/projects/lms-dashboard/LMS Login.png",
        alt: "Ditjen SDA Budget Monitoring Dashboard",
        caption: "Budget Overview, Allocation & Financial Realization Dashboard",
      },
      {
        src: "/images/projects/lms-dashboard/LMS Main.png",
        alt: "Budget Ceiling and Realization Monitoring",
        caption: "Budget Ceiling (Pagu), Spending Realization & Absorption Tracking",
      },
      {
        src: "/images/projects/lms-dashboard/LMS-Menu.png",
        alt: "Government Program and Activity Monitoring",
        caption: "Program, Activity & Infrastructure Project Monitoring",
      }
    ],
    technologies: [
      "Kotlin",
      "Swift",
      "Android XML",
      "SwiftUI",
      "REST API",
      "Data Visualization",
      "Firebase",
      "Clean Architecture",
    ],
    keyContributions: [
      "Developed native Android and iOS application features for government budget monitoring and financial reporting.",
      "Implemented budget allocation and ceiling (pagu) monitoring to provide visibility into available budgets across programs and organizational units.",
      "Integrated REST APIs to retrieve budget planning data, financial realization, and operational monitoring information.",
      "Built financial realization and budget absorption views to help stakeholders evaluate spending performance against allocated budgets.",
      "Implemented structured data presentation and dashboard components for monitoring programs, activities, and infrastructure projects.",
      "Developed reusable UI components and data visualization interfaces to improve information accessibility and consistency across platforms.",
      "Handled API response mapping, data management, and loading and error states to ensure reliable access to monitoring information.",
      "Maintained native Android and iOS implementations to deliver consistent monitoring experiences across mobile platforms.",
    ],
    architectureHighlights: [
      "Native Android and iOS application architecture",
      "REST API integration for centralized government data",
      "Reusable dashboard and financial reporting components",
      "Structured budget allocation and realization data management",
      "Consistent cross-platform monitoring experience",
    ],
  }
  ,
];
