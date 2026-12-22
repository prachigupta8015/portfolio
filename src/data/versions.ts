// Adding a new role/version must require ONLY adding a new key to VERSIONS in data/versions.ts.

import { PortfolioVersion } from "./types";

/**
 * All portfolio content lives in this dictionary.
 * Adding a new role or specialization requires only adding a new key to VERSIONS here.
 * Keep this in sync with public/resume.pdf: recruiters read both side by side.
 */
export const VERSIONS: Record<string, PortfolioVersion> = {
  frontend: {
    label: "React Native",
    watermark: "Mobile + Web",
    name: "Prachi Gupta",
    role: "React Native & Frontend Engineer",
    location: "Haryana, India",
    hello: "Hi, I'm",
    pre: "I build ",
    typed: [
      "cross-platform iOS & Android apps",
      "AI-powered product features",
      "production web apps in React",
    ],
    email: "prachigupta8015@gmail.com",
    cta: "Looking for a React Native engineer who can take a mobile app from first screen to Play Store and App Store release? Let's connect.",
    about: [
      "I'm a React Native & Frontend Engineer with 2+ years of experience shipping production cross-platform mobile apps (iOS & Android) and web apps with React Native, React, and TypeScript.",
      "At Daffodil Software, I work as a core React Native and frontend engineer on client apps in healthcare, education, and transportation, from requirements to release. I've led end-to-end Play Store and App Store releases, and built the shared frontend foundation (component library, form and validation engine, role-based UI) used across projects.",
      "I also build AI-powered features, such as an AI lesson-planning assistant with generated content and images, and native integrations like HealthKit, Health Connect, live GPS tracking, payments, and push notifications.",
    ],
    stats: [
      { value: "2+", label: "Years shipping production apps" },
      { value: "2", label: "App stores released to (Play Store & App Store)" },
      { value: "3", label: "Industries: healthcare, education, transportation" },
      { value: "5", label: "Health metrics synced from HealthKit & Health Connect" },
    ],
    expertise: [
      {
        title: "React Native Mobile",
        description:
          "Cross-platform iOS and Android apps from one codebase: deep-linked push notifications, offline caching, live GPS maps, payments, runtime permissions, and fast paginated lists.",
        skills: ["React Native", "React Navigation", "Reanimated", "Firebase"],
      },
      {
        title: "Native Builds & Releases",
        description:
          "End-to-end Android and iOS releases: app signing, APK/AAB and iOS release builds, testing, store deployment, and Remote Config force-update and maintenance screens.",
        skills: ["Android Studio & Gradle", "Xcode & CocoaPods", "Play Console", "App Store Connect"],
      },
      {
        title: "AI-Powered Features",
        description:
          "LLM features in production apps: an AI lesson-planning assistant with AI-suggested content and AI-generated images, teacher review before use, and export to a formatted PDF.",
        skills: ["LLM integration", "Image generation", "Human-in-the-loop review", "PDF export"],
      },
      {
        title: "Frontend & Quality",
        description:
          "React web apps on a shared foundation of reusable components, a form and validation engine, and role-based UI, kept healthy with framework upgrades, SAST fixes, and Jest tests.",
        skills: ["React.js", "Redux Toolkit", "Jest", "SAST remediation"],
      },
    ],
    projects: [
      {
        title: "School Management Platform — AI, Mobile, Web",
        desc: "A school platform with a React Native app for families and staff and a web portal for administration, including an AI lesson-planning assistant for teachers.",
        highlights: [
          "Integrated an AI lesson-planning assistant: teachers draft curriculum-aware lesson plans, apply AI-suggested content and AI-generated images, and export the plan as a formatted PDF, reducing manual planning effort.",
          "Led end-to-end Android and iOS releases: app signing, APK/AAB and iOS release builds, TestFlight and Play Console internal testing, GitHub Actions builds, and Play Store and App Store deployment with Remote Config force-update.",
          "Integrated Firebase Cloud Messaging and Crashlytics with deep linking via React Navigation, opening the right screen from a notification whether the app is open, backgrounded, or closed.",
          "Implemented secure authentication with token-based login, refresh handling, and credentials stored in Keychain/Keystore.",
          "Integrated REST APIs with error handling and interceptors, plus the Razorpay payment SDK for school fee payments and event registrations.",
          "Offline caching with Redux Toolkit, redux-persist, and MMKV, plus paginated FlatLists and memoization to keep the app fast on slow networks.",
          "Live bus tracking with Google Maps and G10 GPS data, and Android/iOS runtime permissions with graceful fallbacks, giving parents real-time pickup and drop-off visibility.",
        ],
        tags: [
          "React Native",
          "TypeScript",
          "Redux Toolkit",
          "MMKV",
          "Firebase",
          "Razorpay",
          "Google Maps API",
          "AI features",
        ],
        link: "",
        image: "/assets/projects/school-management/dashboard.webp",
        gallery: [
          "/assets/projects/school-management/calendar.webp",
          "/assets/projects/school-management/meal-plan.webp",
        ],
        meta: "iOS + Android + Web · AI lesson planning · Play Store & App Store releases",
      },
      {
        title: "Healthcare App — Mobile (iOS & Android)",
        desc: "A bilingual Arabic/English health app for a Saudi healthcare client that syncs wearable data from Apple HealthKit and Google Health Connect.",
        highlights: [
          "Engineered a platform-agnostic health data sync engine that reads steps, heart rate, HRV, sleep, and weight from HealthKit and Health Connect through one shared interface.",
          "90-day initial backfill, a 7-day lookback for late wearable syncs, and batched uploads with per-metric retry, so no health data is lost when devices sync late.",
          "Bilingual Arabic/English experience with i18next and RTL layouts: icon mirroring, language-specific fonts linked natively on Android and iOS, and runtime layout-direction switching.",
          "Implemented OTP and biometric authentication for secure sign-in on iOS and Android.",
          "Notification foundation: a pre-permission prompt to improve push opt-in, categories mapped to Android channels, and per-channel (push, SMS, email) preferences.",
          "Jest unit tests for sync, daily-summary, and time-zone logic, kept in pure platform-independent functions to catch data bugs before release.",
        ],
        tags: [
          "React Native",
          "TypeScript",
          "HealthKit",
          "Health Connect",
          "i18next / RTL",
          "Firebase",
          "Jest",
        ],
        link: "",
        image: "/assets/projects/healthcare/cover-illustration.jpeg",
        imagePosition: "center",
        gallery: [
          "/assets/projects/healthcare/features-infographic.jpeg",
          "/assets/projects/healthcare/home-screen.png",
        ],
        meta: "HealthKit & Health Connect • Arabic + English (RTL) • No lost health data",
      },
      {
        title: "NearCall — Peer-to-Peer Video Calling App (Android)",
        status: "Personal project",
        desc: "The problem: everyday video calling apps send every call through cloud servers, so they need internet, an account, and a third party handling your audio and video. I built NearCall to connect two Android phones on the same Wi-Fi directly, with no cloud backend: calls work on a local network without internet, and the media never leaves it.",
        highlights: [
          "Real-time, encrypted audio and video between two Android phones over WebRTC, with ICE/SDP negotiation exchanged over WebSockets for signaling.",
          "No cloud backend: one phone hosts a room and runs the signaling server itself; the other finds it on the local Wi-Fi with mDNS/NSD or joins by IP address, with no sign-up or phone number.",
          "Call logic and video rendering written as Kotlin native modules on React Native's New Architecture (TurboModules and Fabric).",
          "Zustand for call and UI state, keeping native call events and the React Native UI in sync.",
        ],
        tags: [
          "React Native",
          "Kotlin",
          "WebRTC",
          "WebSockets",
          "TurboModules",
          "Fabric",
          "mDNS/NSD",
          "Zustand",
        ],
        link: "",
        links: [
          {
            label: "Download APK",
            href: "https://github.com/prachigupta8015/P2PVideoCall/releases/tag/release",
            icon: "download",
          },
          // {
          //   label: "Source code",
          //   href: "https://github.com/prachigupta8015/P2PVideoCall",
          //   icon: "github",
          // },
        ],
        image: "/assets/projects/nearcall/splash.webp",
        imageFit: "contain",
        gallery: [
          "/assets/projects/nearcall/home.webp",
          "/assets/projects/nearcall/host-lobby.webp",
          "/assets/projects/nearcall/join-room.webp",
        ],
        meta: "No cloud backend · WebRTC over local Wi-Fi · Kotlin native modules",
      },
    ],
    photo: "/assets/profile/prachi-gupta.jpeg",
    experience: [
      {
        when: "Sep 2024 — Present",
        title: "Software Engineer – React Native & Frontend",
        org: "Daffodil Software Ltd.",
        location: "Haryana, India",
        companyUrl: "https://www.daffodilsw.com",
        logoText: "DS",
        desc: "Core React Native and frontend engineer on client-facing mobile (iOS & Android) and web apps.",
        highlights: [
          "Contribute as a core React Native and frontend engineer on client-facing mobile and web apps in healthcare, education, and transportation, working with clients, backend, QA, and design teams from requirements to release.",
          "Built and maintained the shared frontend foundation used across projects (reusable component library, form and validation engine, role-based UI), and kept codebases healthy through framework upgrades, security fixes, and performance work.",
          "Led end-to-end Play Store and App Store releases, and shipped AI-powered features, native health-data sync, payments, and push notifications (details under Projects).",
        ],
        tags: [
          "React Native",
          "React",
          "TypeScript",
          "Redux Toolkit",
          "Firebase",
          "App releases",
          "AI features",
        ],
      },
    ],
    stack: [
      "React Native",
      "React",
      "TypeScript",
      "JavaScript",
      "Kotlin",
      "WebRTC",
      "Redux Toolkit",
      "Zustand",
      "MMKV",
      "React Navigation",
      "Reanimated",
      "Firebase",
      "HealthKit",
      "Health Connect",
      "Google Maps",
      "Razorpay",
      "i18next",
      "Jest",
    ],
    skillGroups: [
      {
        category: "Languages",
        items: ["JavaScript (ES6+)", "TypeScript", "HTML5", "CSS3", "Kotlin"],
      },
      {
        category: "Mobile",
        items: [
          "React Native",
          "React Navigation",
          "TurboModules & Fabric (New Architecture)",
          "Native Modules (Kotlin)",
          "Reanimated",
          "Firebase (FCM, Crashlytics)",
          "Google Maps/Places",
          "Razorpay",
          "HealthKit",
          "Health Connect",
          "Keychain/Keystore",
        ],
      },
      {
        category: "Native & Release",
        items: [
          "Android Studio",
          "Gradle",
          "Xcode",
          "CocoaPods",
          "APK/AAB builds",
          "Play Console",
          "App Store Connect",
          "TestFlight",
        ],
      },
      {
        category: "Frontend",
        items: [
          "React.js",
          "React Router",
          "Redux-Saga",
          "Material UI",
          "Tailwind CSS",
          "Bootstrap",
        ],
      },
      {
        category: "State & Data",
        items: [
          "Redux Toolkit",
          "Context API",
          "Zustand",
          "redux-persist",
          "MMKV",
          "REST APIs",
        ],
      },
      {
        category: "Real-Time",
        items: [
          "WebRTC",
          "WebSockets",
          "Socket.IO",
          "ICE/SDP signaling",
          "mDNS/NSD",
        ],
      },
      {
        category: "AI",
        items: [
          "LLM content & image generation",
          "Human-in-the-loop review",
          "Cursor",
          "GitHub Copilot",
          "Claude Code",
        ],
      },
      {
        category: "Quality & Tools",
        items: [
          "Jest",
          "React Native Testing Library",
          "ESLint",
          "Prettier",
          "SAST remediation",
          "i18n/RTL",
          "Git",
          "GitHub",
          "GitHub Actions",
          "GitLab",
          "Bitbucket",
          "Postman",
          "Agile/Scrum",
        ],
      },
    ],
    education: [
      {
        period: "2021 — 2025",
        title: "Bachelor of Computer Science & Engineering",
        org: "Kurukshetra University",
        note: "GPA: 8.07 • Panipat Institute of Engineering and Technology.",
      },
    ],
    testimonials: [],
    availability: {
      open: true,
      text: "Open to React Native & Frontend roles",
    },
    resumeUrl: "/resume.pdf",
    resumeFileName: "Prachi_Gupta_Resume.pdf",
    archiveUrl: "https://github.com/prachigupta8015",
    socials: {
      github: "https://github.com/prachigupta8015",
      linkedin: "https://www.linkedin.com/in/prachigupta8015",
    },
  },
};
