import type { ContentCopy } from "../types";

/** English content, translated from Brazilian Portuguese. */
export const en = {
  profile: {
    role: "Full Cycle Developer",
    location: "Areial, Paraíba, Brazil",
    education:
      "Associate degree in Systems Analysis and Development, IFPB (2024 to 2026)",
    mailSubject: "Contact from the portfolio",
  },
  areas: {
    web: {
      title: "Web",
      text: "Product apps and websites with Next.js and TypeScript, covering routing, forms, authentication and integration with in-house APIs.",
    },
    mobile: {
      title: "Mobile",
      text: "Flutter apps for Android, iOS, web and desktop, with a feature-first structure, MVVM and local persistence. Published on Google Play.",
    },
    backend: {
      title: "Backend",
      text: "HTTP APIs and services in Go, Java and Node.js, with relational modeling, authentication and integration with external services.",
    },
    oss: {
      title: "Open Source",
      text: "Published Flutter and Go packages, with a documented public API, examples and versioning.",
    },
  },
  cycle: {
    understand: {
      verb: "Understand",
      title: "The problem before the solution",
      text: "I start with the domain: who uses it, what it needs to solve and which rules hold the business together. Requirements and the data model come from there.",
      proof: [
        {
          label: "My Commerce",
          detail: "SaaS modeled on the daily routine of small business owners",
        },
        {
          label: "SQL Studio",
          detail: "Ready-made schemas with seed data for practice",
        },
      ],
    },
    design: {
      verb: "Design",
      title: "Architecture and interface",
      text: "I define boundaries, layers and flows before the first screen. MVVM, Clean Architecture and feature-first, so the product grows without rewrites.",
      proof: [
        {
          label: "Academic Planner",
          detail: "Architecture reference for medium and large apps",
        },
        {
          label: "Agent Skills",
          detail: "Design system, routes and tests documented as standards",
        },
      ],
    },
    build: {
      verb: "Build",
      title: "Web, mobile and backend",
      text: "I build the product end to end: interfaces in Next.js, apps in Flutter and APIs in Spring Boot and Go on top of relational databases.",
      proof: [
        {
          label: "My Commerce",
          detail: "Spring Boot API serving the Next.js dashboard",
        },
        {
          label: "Music App",
          detail: "Background playback and an offline-first local database",
        },
      ],
    },
    validate: {
      verb: "Validate",
      title: "Quality as a requirement",
      text: "Unit and end-to-end tests, accessibility audits and security policies are part of the delivery, not a later step.",
      proof: [
        {
          label: "MacDocs",
          detail: "Vitest, Playwright, axe and Content Security Policy",
        },
        {
          label: "Flutter Result",
          detail: "Errors modeled explicitly instead of exceptions",
        },
      ],
    },
    ship: {
      verb: "Ship",
      title: "From build to store",
      text: "Release builds, store publishing, containerization and deployment. A product only exists once it reaches the people who use it.",
      proof: [
        {
          label: "Flutter Guide",
          detail: "Published on Google Play, with an official website",
        },
        {
          label: "Packages",
          detail: "Published on pub.dev and pkg.go.dev",
        },
      ],
    },
    evolve: {
      verb: "Evolve",
      title: "Maintain and improve",
      text: "Versioning, documentation, internationalization and betas with real users. Good software is software that stays easy to change.",
      proof: [
        {
          label: "SQL Studio",
          detail: "Closed beta and an interface in three languages",
        },
        {
          label: "Packages",
          detail: "Documented public API, examples and releases",
        },
      ],
    },
  },
  layers: {
    interface: {
      label: "Interface",
      caption:
        "Where users touch the product. Typed components, routing, loading states and accessibility treated as a requirement.",
    },
    mobile: {
      label: "Mobile",
      caption:
        "Cross-platform Flutter apps with MVVM, Riverpod, typed navigation with go_router and a feature-first architecture.",
    },
    services: {
      label: "Services",
      caption:
        "REST APIs with clear contracts, authentication and well-separated layers, from controller to repository.",
    },
    data: {
      label: "Data",
      caption:
        "Relational modeling, explicit queries and local persistence for offline-first experiences.",
    },
    infra: {
      label: "Infra",
      caption:
        "Reproducible environments, disciplined versioning and an automated path to production.",
    },
  },
  stats: {
    experienceYears: "years with apps in production",
    publishedApps: "apps published on Google Play",
    packages: "published open source packages",
    repositories: "public repositories on GitHub",
  },
  projects: {
    elevasign: {
      kind: "Mobile app at Media4ALL",
      summary:
        "A legally binding digital signature platform that companies use to manage contracts and documents. In the app, I bring all of that to the phone: sign, track and organize documents from anywhere.",
      highlight:
        "I have been on the project since its first versions: I started as an intern and now work as a full stack developer.",
      features: [
        "Signing with ICP-Brasil certificates, electronic signatures, tokens and digital acceptance.",
        "Tracking of pending documents and the progress of each signature.",
        "Dashboards with document and signature indicators.",
        "Smart summaries, with questions and answers about the document.",
      ],
      caseStudy: {
        problem:
          "Companies and their employees needed to sign legally binding documents and follow processes without relying on a computer. The challenge was to bring the platform to the phone without giving up security or clarity.",
        decisions: [
          "I organize features in layers, so business rules, data and screens evolve without getting in each other's way.",
          "I write automated tests for the app's main journeys.",
          "I keep the app ready for more than one language.",
        ],
        architecture:
          "The app is built with Flutter, using Riverpod for state and code organized by feature.",
        challenges: [
          "Handling flows where a mistake is costly, such as digital certificates, facial biometrics and liveness checks.",
          "Integrating native features, such as the camera and notifications, on Android and iOS.",
          "Evolving the app while the product is in use, without disrupting the people who rely on it every day.",
        ],
        result: [
          "An app published on Google Play that I have worked on since its first version.",
          "More than 5 thousand downloads on Google Play.",
        ],
      },
    },
    "sql-studio": {
      kind: "Offline-first Android app",
      summary:
        "I built SQL Studio for anyone who wants to practice SQL without installing anything or needing an internet connection. The app comes with sample databases, an editor to write queries and a console that shows the results instantly.",
      highlight:
        "When a query goes wrong, the error is shown clearly, and the database returns to its original state with a single tap. The interface is available in Portuguese, English and Spanish.",
      features: [
        "Sample databases ready to query, each with its own structure and data.",
        "An editor with syntax highlighting and a full-screen mode, for comfortable writing.",
        "A view of the database structure without writing any SQL.",
        "Query suggestions, from the simplest to the most advanced, for beginners.",
        "An interface in three languages and a light, dark or system theme.",
      ],
    },
    "my-commerce": {
      kind: "SaaS · academic project",
      summary:
        "A platform for small business owners to create and manage their own online store. I built it on my own at IFPB for three courses at once: Web Application Development II, Databases II and Systems Analysis and Design.",
      highlight:
        "I took care of everything, from modeling to the dashboard: a Spring Boot API documented with Swagger, a Next.js dashboard and each type of data stored where it makes the most sense, with PostgreSQL, Redis, MinIO and MongoDB.",
      features: [
        "Three access roles: customer, store owner and administrator, each seeing only what they need.",
        "From the dashboard, store owners create and manage stores, products and orders.",
        "Store and product images kept in a dedicated file service (MinIO).",
        "A versioned database schema, with the most important rules enforced directly in PostgreSQL.",
        "A single command starts the database, API and dashboard together with Docker.",
      ],
      caseStudy: {
        problem:
          "Many small business owners want to sell online but lack the technical knowledge to set up a store. At the same time, I needed a project that met the requirements of three IFPB courses: analysis and design, databases and web development.",
        decisions: [
          "I split the system into a Spring Boot API, documented with Swagger, and a Next.js dashboard that consumes it.",
          "I chose a store for each type of data: PostgreSQL for the core, Redis for caching and sessions, MinIO for images and MongoDB for usage logs.",
          "I enforced the most important rules directly in the database and versioned the whole schema with Liquibase.",
          "I defined three access roles from the start: customer, store owner and administrator.",
        ],
        architecture:
          "The API and the dashboard live in the same repository. With Docker Compose, PostgreSQL, Redis, MinIO and MongoDB start together, and a single command launches the database, API and dashboard.",
        challenges: [
          "Keeping four data services working well together, each with a clear responsibility.",
          "Carrying what I modeled in the analysis course through to the database and the interface, keeping the three courses consistent.",
        ],
        result: [
          "A complete system, from database to dashboard, that anyone can run with a single command.",
          "Documentation for each part and for the API, with step-by-step setup and run instructions.",
        ],
      },
    },
    "adilson-hair-stylist": {
      kind: "Website for a hair salon",
      summary:
        "A website I built for a hair salon in Areial, Paraíba, designed to lead visitors to book: services with prices, opening hours, location, a gallery, FAQs and a form that composes the message and opens WhatsApp.",
      highlight:
        "It is live on its own domain. I confirmed every detail with the salon owner and designed the layout mobile first, where most customers come from.",
      features: [
        "A booking form that composes the message and opens the salon's WhatsApp.",
        "Services with prices, opening hours and an open or closed notice.",
        "A gallery, FAQs and a location with directions on Google Maps.",
        "Ready to rank well on search engines and to look good when shared on social media.",
      ],
    },
    avero: {
      kind: "Online store concept",
      summary:
        "An electronics store concept designed around the way Brazilians shop: installments, shipping by postal code and the Pix total appear exactly where people expect to find them.",
      highlight:
        "I built it to explore what makes an online store easy to use, from storefront to cart.",
      features: [
        "A featured carousel, a department menu and a search that suggests as you type.",
        "Flash deals with a countdown and product rows that scroll as you drag.",
        "A catalog in grid or list view, with filters kept in the page address to share a ready-made search.",
        "A product page with a gallery per color, zoom, installments and shipping by postal code.",
        "A cart with undo, save for later, coupons and the total by Pix or card.",
      ],
    },
    zenite: {
      kind: "Online store concept",
      summary:
        "A drone store concept made to help people who do not know which one to choose. I used data from DJI's official spec sheets so every comparison stays true to the real product.",
      highlight:
        "Visitors can compare models, get a recommendation and find out which accessories fit their own drone.",
      features: [
        "Side-by-side comparison of up to four drones, with the selection saved in the page address.",
        "An assistant that recommends the right drone based on use, budget and experience.",
        "A search for compatible accessories and kits that go into the cart at once.",
        "Flight guides and a summary of Brazilian regulations for beginners.",
        "Cart, favorites, checkout and an account area with orders and addresses.",
      ],
    },
    "verde-fitness": {
      kind: "Gym website concept",
      summary:
        "A single-page website for a gym that answers what people want to know before signing up: classes, facilities, trainers, plans and how to book a first visit on WhatsApp.",
      features: [
        "Featured classes you control with a click, a tap or the keyboard.",
        "Facilities, trainers with a WhatsApp shortcut and plans with the main one highlighted.",
        "Moving testimonials, FAQs and a WhatsApp button always within reach.",
        "Automated tests and accessibility checks.",
      ],
    },
    "flutter-guide": {
      kind: "Educational app",
      summary:
        "An app to learn Flutter hands-on: every example runs inside the app, next to the code that builds it. It has been on Google Play since 2024, and I have kept maintaining it ever since.",
      features: [
        "A catalog of widgets, functions and packages, each with code and an interactive demo.",
        "Themes for code samples, favorites and search.",
        "An interface in Portuguese, English and Spanish, with light and dark themes.",
      ],
    },
    "go-pkg": {
      kind: "Web platform",
      summary:
        "Choosing a Go package usually takes several open tabs. With Go PKG, I brought everything together in one place: search, details for each package, side-by-side comparison and an AI assistant.",
      features: [
        "Search with category filters and sorting by stars, forks or last update.",
        "A page for each package with documentation, versions, release history and a quality score.",
        "Side-by-side comparison of several packages and favorites saved in the browser.",
        "Gopher AI: an AI assistant (Gemini) that explains packages, generates examples and answers questions about Go.",
        "AI-generated summaries for each package and light and dark themes.",
      ],
      caseStudy: {
        problem:
          "To choose a Go package, I always ended up gathering information from several places: stars, license, versions, releases and code quality. I wanted a place that brought all of it together, as a practical alternative to pkg.go.dev.",
        decisions: [
          "I combined three data sources: the GitHub API, the official Go module proxy and Go Report Card.",
          "I kept access keys, such as the GitHub and Gemini ones, on the server only, away from the browser.",
          "I organized the code in layers with one-way dependencies, which keeps the logic easy to test.",
          "I validated API responses and standardized how errors are reported.",
        ],
        architecture:
          "Next.js with server rendering and the framework's own cache. A dedicated route accepts package paths with slashes, such as golang.org/x/net, and Gopher AI uses Gemini with the context of the package you are viewing.",
        challenges: [
          "Handling the limits and failures of three external services without breaking the page for the person using it.",
          "Giving the AI the right context, so it answers about the open package or about Go in general.",
        ],
        result: [
          "A live platform with search, comparison, favorites and AI-generated summaries.",
          "Automated unit and end-to-end tests, including accessibility.",
          "Architecture, security and contribution docs in three languages.",
        ],
      },
    },
    "mac-docs": {
      kind: "Study documentation",
      summary:
        "I turned the content of Mathematics Applied to Computing into an easy-to-navigate study site, with formulas, search and interactive components for practice.",
      features: [
        "Every content page automatically becomes a route, a menu item and a search result.",
        "Math formulas and interactive components, such as step-by-step solutions, proofs and set and matrix calculators.",
        "A table of contents that follows your reading, an estimated reading time and prerequisites for each page.",
        "Per-page notes saved in your browser, with search, export and undo.",
        "Automated tests, accessibility audits and security policies in place.",
      ],
    },
    "music-app": {
      kind: "Offline-first Android app",
      summary:
        "A music player that turns the files on your phone into an organized library, with playlists, lyrics and listening stats.",
      features: [
        "The library is built from the files on the device, with tracks, albums, artists and covers.",
        "Gapless playback, crossfade, adjustable speed and a sleep timer, with controls in the notification.",
        "Playlists you reorder by dragging, favorites, search and lyrics.",
        "Storage control by folder and stats on what you listen to most.",
        "An interface in four languages, light and dark themes and labels for screen readers.",
      ],
    },
    "catch-the-cat": {
      kind: "Cross-platform game",
      summary:
        "A strategy game on a hexagonal board: on each move you place a barrier and try to trap the cat before it escapes. It runs on Android, web and desktop from the same codebase.",
      features: [
        "An 11 by 11 board, with one barrier per move.",
        "Three difficulty levels that change the starting board and how clever the cat is.",
        "A win and loss scoreboard kept between games.",
        "Code organized by feature, with the game logic separate from the screens.",
      ],
    },
    "flutter-guide-web": {
      kind: "Official product website",
      summary:
        "The Flutter Guide website, with the app's features, screenshots, privacy policy and a direct link to Google Play.",
      features: [
        "Available in Portuguese, English and Spanish.",
        "A what's new page built from the app's release history, updated automatically.",
        "Links that open the shared example in the app, with Google Play as a fallback.",
        "Accessibility checked on every page, search engine optimization and security headers.",
      ],
    },
    "go-auth": {
      kind: "Authentication API",
      summary:
        "A sign-up, login and permissions system in Go, with PostgreSQL, typed queries and Docker Compose.",
    },
    "nestjs-auth": {
      kind: "Authentication API",
      summary:
        "A sign-up, login and permissions system in NestJS, with Prisma, PostgreSQL and JWT.",
    },
  },
  packages: {
    scroll_infinity:
      "Infinite scrolling with paginated loading for dynamic lists in Flutter.",
    flutter_syntax_highlighter:
      "Syntax highlighting for Dart and Flutter with light and dark themes, line numbers and selection.",
    "go-validators":
      "Composable validators for Go applications, with a simple and extensible API.",
  },
  references: {
    academic_planner_app: {
      topic:
        "MVVM, Clean Architecture and feature-first for medium and large apps.",
      tag: "Architecture",
    },
    flutter_http_architecture: {
      topic:
        "A decoupled network layer, with semantic errors and automatic retries.",
      tag: "Networking",
    },
    flutter_result: {
      topic: "Success and failure modeled explicitly with the Result concept.",
      tag: "Errors",
    },
    flutter_navigation: {
      topic:
        "From the native Navigator to GoRouter: parameters, redirects and shells.",
      tag: "Navigation",
    },
    flutter_i18n_architecture: {
      topic: "Layered internationalization for Flutter apps.",
      tag: "Languages",
    },
    materials: {
      topic:
        "Study materials on a range of technologies, with further references.",
      tag: "Study",
    },
  },
  experience: {
    role: "Full Stack Developer",
    place: "João Pessoa, Brazil · Remote",
    text: "I develop and maintain the ElevaSign app, a digital signature platform published on Google Play. I have been on the project since its first versions: I started as an intern and now work as a full stack developer.",
    phases: {
      contractor: "Full Stack Developer",
      internship: "Mobile Developer",
    },
  },
  timeline: {
    "2022": {
      title: "First steps",
      text: [
        "I started programming on my own in the second term of my final year of high school, without knowing anyone in the field. It all began with **JavaScript**, and soon after, with HTML and CSS, came my first websites.",
        "From the start, I adopted a rule I still follow today: **learn by building**. Every new technology became a project of my own, and that is how I got to React, TypeScript and Next.js.",
      ],
      tags: ["JavaScript", "React", "Next.js"],
    },
    "2023": {
      title: "From the server to Flutter",
      text: [
        "With a solid web foundation, I moved on to the backend. Using Node.js and TypeScript, I built my **first APIs**, including an authentication system with NestJS.",
        "That same year, I started exploring mobile. I tried Kotlin with Jetpack Compose and React Native until a developer recommended **Flutter**, which has been the foundation of my mobile work ever since.",
      ],
      tags: ["Node.js", "NestJS", "Flutter"],
    },
    "2024": {
      title: "College and a first job",
      text: [
        "In February, I enrolled in **Systems Analysis and Development at IFPB**. A month and a half later came my first job: **intern at Media4ALL**, building the ElevaSign app in Flutter from its first versions.",
        "My routine became split between college, work and personal projects. At that pace, I published **Flutter Guide** on Google Play and the scroll_infinity and go-validators packages, which I still maintain.",
      ],
      tags: ["IFPB", "Media4ALL", "Google Play", "pub.dev"],
    },
    "2025": {
      title: "End-to-end products",
      text: [
        "At college, **My Commerce** brought three courses together in a single project: a platform for small business owners to create their online stores, with a Spring Boot backend and a Next.js dashboard.",
        "On my own, I started SQL Studio, an app to practice SQL offline, and published flutter_syntax_highlighter on pub.dev. Meanwhile, ElevaSign kept growing at Media4ALL, and I also took over its automated tests.",
      ],
      tags: ["Spring Boot", "PostgreSQL", "Next.js"],
    },
    "2026": {
      title: "Full stack and live products",
      text: [
        "I finished my internship at Media4ALL and started working as a **full stack developer** under a contractor agreement, still on ElevaSign, the project I have followed since its first version.",
        "In personal projects, I created Flutter reference repositories on architecture, networking, error handling, navigation and internationalization. On the web, I launched **Go PKG**, a platform to find and compare Go packages with an AI assistant. I also turned a college course into **MacDocs**, a study site with interactive exercises, and launched the Adilson Hair Stylist salon website.",
        "To close the year, **I graduate from IFPB** in December.",
      ],
      tags: ["Full Stack", "Architecture", "Testing"],
    },
  },
  quotes: [
    {
      text: "Simplicity is the ultimate sophistication.",
      author: "Leonardo da Vinci",
    },
    {
      text: "Any fool can write code that a computer can understand. Good programmers write code that humans can understand.",
      author: "Martin Fowler",
    },
    {
      text: "The best way to predict the future is to invent it.",
      author: "Alan Kay",
    },
    {
      text: "We are what we repeatedly do. Excellence, then, is not an act, but a habit.",
      author: "Will Durant, on Aristotle",
    },
    {
      text: "Happiness depends more on what we are than on what we have.",
      author: "Arthur Schopenhauer",
    },
    {
      text: "Nothing that was will be again the way it once was.",
      author: "Lulu Santos and Nelson Motta",
    },
    {
      text: "We cannot teach anyone anything; we can only help them find the answer within themselves.",
      author: "Galileo Galilei",
    },
    {
      text: "There is no favorable wind for those who do not know where to go.",
      author: "Seneca",
    },
    {
      text: "True power is self-control.",
      author: "Buddha",
    },
    {
      text: "True freedom is living according to your own essence.",
      author: "Epictetus",
    },
    {
      text: "Your worst sin is having destroyed and betrayed yourself for nothing.",
      author: "Fyodor Dostoevsky",
    },
  ],
  technologies: {
    flutter: {
      about:
        "Google's UI toolkit for building natively compiled apps for mobile, web and desktop from a single codebase.",
      usage:
        "At ElevaSign, I develop the app published on Google Play, with ICP-Brasil certificate signing, electronic signatures and document tracking.",
      tags: ["Cross-platform", "MVVM", "Feature-first"],
    },
    dart: {
      about:
        "A client-optimized language with null safety and native compilation, the foundation of Flutter.",
      usage:
        "I published scroll_infinity and flutter_syntax_highlighter on pub.dev, and modeled errors with the Result concept in the Flutter Result reference project.",
      tags: ["Null safety", "Packages", "AOT"],
    },
    react: {
      about: "A library for building interfaces out of components.",
      usage:
        "This portfolio: animated sections, the technology explorer you are using and the project panel with keyboard navigation.",
      tags: ["Components", "Hooks", "UI"],
    },
    nextjs: {
      about:
        "A production React framework with hybrid rendering, routing and built-in optimizations.",
      usage:
        "In MacDocs, every content page becomes a route, a menu item and a search result. In Avero, catalog filters live in the page address.",
      tags: ["SSR", "SSG", "App Router"],
    },
    typescript: {
      about:
        "JavaScript with static types, bringing safety and better tooling to projects of any scale.",
      usage: "End-to-end typing in Go PKG, MacDocs and the NestJS APIs.",
      tags: ["Types", "Safety", "DX"],
    },
    javascript: {
      about: "The language of the web, in the browser and on the server.",
      usage:
        "My first language, in 2022: my first websites with HTML and CSS and the foundation I carried into React and TypeScript.",
      tags: ["Web", "Browser"],
    },
    tailwind: {
      about:
        "A utility-first CSS framework for building interfaces right in the markup, with consistent design tokens.",
      usage:
        "Styling for Avero, Zênite and Verde Fitness, with layouts that adapt from phone to desktop.",
      tags: ["Utility-first", "Design tokens"],
    },
    shadcn: {
      about:
        "A collection of accessible components that live in your code, ready to customize.",
      usage:
        "Components for Go PKG and the Flutter Guide website, adapted to each project's identity.",
      tags: ["Components", "Accessibility"],
    },
    java: {
      about:
        "A robust object-oriented language and an industry standard for enterprise applications.",
      usage:
        "The backend language of My Commerce, a project that brought three IFPB courses together.",
      tags: ["OOP", "JVM"],
    },
    spring: {
      about:
        "A framework that simplifies Java applications with convention over configuration.",
      usage:
        "The My Commerce API, documented and with three access roles: customer, store owner and administrator.",
      tags: ["REST", "JPA", "Security"],
    },
    go: {
      about:
        "A simple, fast and concurrent language, created at Google for scalable systems.",
      usage:
        "I published go-validators on pkg.go.dev and built Go Auth, an authentication API with Gin.",
      tags: ["Concurrency", "APIs", "Packages"],
    },
    node: {
      about: "An event-driven JavaScript runtime for network applications.",
      usage:
        "My first backend, in 2023: my first APIs and an authentication system with NestJS.",
      tags: ["Runtime", "Events"],
    },
    nestjs: {
      about:
        "A progressive Node.js framework for server applications organized in modules.",
      usage: "An authentication and authorization system with Prisma and JWT.",
      tags: ["Modules", "DI", "JWT"],
    },
    express: {
      about: "A minimalist web framework for Node.js.",
      tags: ["Minimalist", "HTTP"],
    },
    postgres: {
      about:
        "An open source relational database known for reliability and data integrity.",
      usage:
        "The main database of my backends: My Commerce, Go Auth and NestJS Auth.",
      tags: ["Relational", "SQL"],
    },
    sqlite: {
      about: "A small, fast, serverless embedded SQL database.",
      usage: "The heart of the offline-first apps: SQL Studio and Music App.",
      tags: ["Embedded", "Offline"],
    },
    mysql: {
      about: "A relational database widely adopted on the web.",
      tags: ["Relational"],
    },
    prisma: {
      about:
        "An ORM for Node.js and TypeScript with typed queries and declarative modeling.",
      usage: "The data layer of NestJS Auth.",
      tags: ["ORM", "Types"],
    },
    firebase: {
      about:
        "Google's platform with authentication, a realtime database and services for apps.",
      tags: ["BaaS", "Mobile"],
    },
    docker: {
      about:
        "A platform to package and run applications in reproducible containers.",
      usage:
        "In My Commerce, a single command starts the database, API and dashboard together.",
      tags: ["Containers", "Compose"],
    },
    git: {
      about: "Distributed version control.",
      usage:
        "More than 59 public repositories on GitHub, each with its own history.",
      tags: ["Version control"],
    },
    actions: {
      about: "CI/CD automation built into GitHub.",
      tags: ["CI/CD", "Automation"],
    },
    linux: {
      about:
        "An open source operating system, the foundation of modern infrastructure.",
      tags: ["System", "Terminal"],
    },
    riverpod: {
      about:
        "A state management and dependency injection library for Flutter, with testable, compile-time safe providers.",
      usage: "State and dependencies in SQL Studio and Music App.",
      tags: ["State", "Dependency injection"],
    },
    gin: {
      about:
        "A lightweight, fast HTTP framework for Go, with routing and middleware.",
      usage: "The Go Auth authentication API.",
      tags: ["Go", "HTTP", "Middleware"],
    },
    redis: {
      about:
        "An in-memory key-value database used for caching, sessions and queues.",
      usage: "Caching and token storage in My Commerce.",
      tags: ["Cache", "Key-value"],
    },
    mongodb: {
      about: "A document-oriented database with a flexible schema.",
      usage: "Logs and analytics data in My Commerce.",
      tags: ["Documents", "NoSQL"],
    },
    vitest: {
      about:
        "A fast testing framework, integrated with the Vite ecosystem and compatible with the Jest API.",
      usage:
        "Unit and component tests in Go PKG, MacDocs and the website concepts.",
      tags: ["Testing", "Unit"],
    },
    playwright: {
      about:
        "Microsoft's tool for end-to-end testing across Chromium, Firefox and WebKit.",
      usage:
        "Full user journeys and accessibility checks with axe in Go PKG, MacDocs and the website concepts.",
      tags: ["Testing", "End-to-end"],
    },
  },
} satisfies ContentCopy;
