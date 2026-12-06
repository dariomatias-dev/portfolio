import type { ResumeCopy } from "./types";

export const en: ResumeCopy = {
  filename: "resume-dario-matias.pdf",
  title: "Résumé",
  label: "RÉSUMÉ",
  keywords:
    "Full Cycle Developer, Full Stack Developer, Next.js, TypeScript, Flutter, Spring Boot, Go, PostgreSQL",
  areas: "Web, mobile and backend",
  summary: [
    "Full cycle developer who follows the product from understanding the problem to evolving it in production. I work across web, mobile and backend with Next.js, Flutter, Spring Boot and Go, with attention to architecture, testing and long-term maintenance.",
    "Self-taught since 2022, I learn each technology by building my own projects: I started with the web, moved on to the backend and adopted Flutter as the foundation of my mobile work. At {company} since 2024, I started as an intern on the app of a legally binding digital signature platform and now work as a full stack developer.",
  ],
  sections: {
    summary: "SUMMARY",
    experience: "EXPERIENCE",
    education: "EDUCATION",
    skills: "SKILLS",
    journey: "JOURNEY",
    projects: "PROJECTS",
    openSource: "OPEN SOURCE",
  },
  experience: {
    product:
      "App of ElevaSign, a legally binding digital signature platform published on Google Play.",
    roles: {
      contractor: [
        "I develop and maintain the Flutter app, integrated with the platform's APIs.",
        "I evolve the app's signing flows, with ICP-Brasil certificates, electronic signatures, tokens and digital acceptance.",
      ],
      internship: [
        "I worked on the app from its first versions, building Flutter features integrated with the platform's APIs.",
        "I helped the app grow to cover signing, document tracking, support and metrics dashboards.",
      ],
    },
  },
  education: {
    degree: "Associate degree in Systems Analysis and Development",
    institution: "Federal Institute of Paraíba (IFPB)",
    note: "expected to finish in December 2026",
  },
  skills: {
    interface: "Web",
    mobile: "Mobile",
    services: "Backend",
    data: "Data",
    infra: "Infra",
    practices: "Practices",
    practicesList:
      "MVVM, Clean Architecture, feature-first structure, automated testing, accessibility, internationalization, technical documentation",
  },
  technologies: "Technologies",
  present: "present",
  period: "{start} to {end}",
  updated: "Updated in {date}",
  page: "Page {n} of {total}",
  quality:
    "{points}/{max} pub.dev quality points · {downloads} downloads in the last 30 days",
  unavailable: "The résumé is temporarily unavailable.",
  projects: {
    "my-commerce": {
      desc: "Platform for small business owners to create and manage online stores, built at IFPB as the capstone project of Web Application Development II, Databases II and Systems Analysis and Design.",
      points: [
        "Built it on my own, from requirements to delivery: modeling, database, API and dashboard, keeping the three courses consistent.",
        "Created a Spring Boot API documented with Swagger, with three access roles: customer, store owner and administrator.",
        "Kept each kind of data in the right store: PostgreSQL for the core, Redis for cache and sessions, MinIO for images and MongoDB for usage logs.",
        "Built the Next.js dashboard to manage stores, products and orders, and made the whole environment start with a single Docker command.",
      ],
    },
    "go-pkg": {
      desc: "Web platform to find and compare Go packages, bringing together data from GitHub, the official module registry and Go Report Card.",
      points: [
        "Gathered documentation, versions, release history and quality grade on each page, with side-by-side comparison of packages.",
        "Integrated an AI assistant (Gemini) that explains packages, generates usage examples and summarizes each project.",
        "Kept access keys on the server, handled failures of external services and covered the project with automated tests, accessibility included.",
      ],
    },
    "adilson-hair-stylist": {
      desc: "Website I built on my own initiative for a hair salon in Areial (PB), live on its own domain.",
      points: [
        "Created a booking flow that composes the message and opens the salon's WhatsApp, along with services, prices, opening hours and directions on Google Maps.",
        "Validated the content with the salon owner and designed the layout phone first, where most customers are.",
        "Prepared the site for search engines and for sharing on social networks.",
      ],
    },
    "sql-studio": {
      desc: "Android app to practice SQL offline, with sample databases ready to query, in closed beta on Google Play.",
      points: [
        "Built an editor with syntax highlighting, a results console and a view of the database structure without writing code.",
        "Added restoring the database to its original state and query suggestions for beginners.",
        "Interface in English, Portuguese and Spanish, with light and dark themes.",
      ],
    },
    zenite: {
      desc: "Concept drone store built on data from DJI's official spec sheets.",
      points: [
        "Created comparison of up to four drones, an assistant that recommends a model by use and budget, and a search for compatible accessories.",
        "Implemented a complete cart, account and orders, with automated tests and accessibility checks.",
      ],
    },
    avero: {
      desc: "Concept electronics store designed around the way people shop in Brazil.",
      points: [
        "Installments, shipping by postal code, coupons, Pix totals and countdown deals.",
        "Catalog with filters kept in the page address, so a ready search can be shared.",
      ],
    },
    "mac-docs": {
      desc: "Study site for Mathematics Applied to Computing, where each content page automatically becomes a route, a menu item and a search result.",
      points: [
        "Math formulas, interactive calculators and personal notes saved in the browser.",
        "Automated tests, an accessibility audit and configured security policies.",
      ],
    },
    "music-app": {
      desc: "Music player for Android that organizes the library from the files on the device.",
      points: [
        "Gapless playback, crossfade, sleep timer and notification controls.",
        "Playlists, lyrics, listening stats and an interface in four languages, with care for screen readers.",
      ],
    },
    "flutter-guide": {
      desc: "App published on Google Play that teaches Flutter with a catalog of widgets, functions and packages, each with code and an interactive demo.",
      points: [
        "Published in 2024 and maintained since, with a web version and an interface in three languages.",
      ],
    },
  },
};
