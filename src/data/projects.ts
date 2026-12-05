// Real projects only. Images: public/projects/<id>.webp (card) and <id>-full.webp (detail page).

export type Category = "Website" | "E-commerce" | "Web App" | "Desktop App" | "Mobile App" | "Bot";

export type Project = {
  id: string;
  title: string;
  category: Category;
  status: string;
  role: string;
  language: string;
  desc: string;
  overview: string;
  features: string[];
  tags: string[];
  image: string;
  full: string;
  images: string[];
  note?: string;
  live?: string;
  liveLabel?: string;
  repo?: string;
};

export const categories: ("All" | Category)[] = ["All", "Website", "E-commerce", "Web App", "Desktop App", "Mobile App", "Bot"];

type Seed = Omit<Project, "image" | "full" | "images"> & { image?: string; images?: string[] };

const seeds: Seed[] = [
  {
    id: "fashionhub", title: "FashionHub", category: "E-commerce", status: "Live", role: "Creator", language: "English",
    desc: "Modular e-commerce PWA for clothing with WhatsApp, order form and online payment checkout, plus an admin dashboard.",
    overview: "FashionHub is a fashion store built as an installable progressive web app. The shop front shows seasonal drops, categories and trending products. Checkout is split into independent modules: WhatsApp, an order form and online payment. An admin dashboard manages the store.",
    features: ["Hero slider with seasonal collections", "Categories: hoodies, sweats, tees, jackets", "WhatsApp, order form and online payment checkout modules", "Admin dashboard", "Installable as a PWA"],
    tags: ["PWA", "E-commerce", "Vercel"],
    live: "https://fashion-hubstore.vercel.app/",
    image: "/live/fashion-hubstore.jpg",
  },
  {
    id: "shoehub", title: "ShoeHub", category: "E-commerce", status: "Live", role: "Creator", language: "English",
    desc: "Sneaker store PWA with modular checkout (WhatsApp, order form, online payment) and a full admin dashboard.",
    overview: "ShoeHub is a sneaker store built as an installable progressive web app. It lists brands and best sellers with prices, ratings and discounts, and uses the same modular checkout and admin dashboard as FashionHub.",
    features: ["Brand and category browsing", "Best sellers with ratings and discounts", "WhatsApp, order form and online payment checkout modules", "Admin dashboard", "Installable as a PWA"],
    tags: ["PWA", "E-commerce", "Vercel"],
    live: "https://shoehub-store.vercel.app/",
    image: "/live/shoehub-store.jpg",
  },
  {
    id: "aldiwan", title: "Al Diwan Arabic Coffee", category: "E-commerce", status: "Live", role: "Creator", language: "Arabic",
    desc: "Arabic coffee roaster and cafe store with RTL layout, Arabic fonts and offline support.",
    overview: "A store site for an Arabic coffee roaster and cafe (محمصة ومقهى الديوان العربي), covering Saudi, Egyptian and Emirati coffee blends and specialty V60 beans. It is fully Arabic with RTL layout and works offline.",
    features: ["Arabic RTL storefront", "Coffee and machine collections", "Blend maker and brewing guide", "Cart and offline support", "Arabic fonts throughout"],
    tags: ["RTL", "PWA", "Vercel"],
    live: "https://coffee-arab.vercel.app/",
    image: "/live/coffee-arab.jpg",
  },
  {
    id: "nexusarab", title: "Nexus Arab", category: "Website", status: "Live", role: "Creator", language: "English",
    desc: "Website for a software development company: company sites, desktop software, SaaS and mobile apps.",
    overview: "Nexus Arab is a company site for a software studio that builds company and personal websites, Windows desktop software, SaaS platforms and mobile apps. It has an animated hero with a code card, a services section and a quick-search shortcut.",
    features: ["Animated hero with live code card", "Sections: services, portfolio, pricing, about, contact", "Tech stack strip", "Quick search shortcut"],
    tags: ["Next.js", "Animation", "Vercel"],
    live: "https://nexus-arab.vercel.app/",
    image: "/live/nexus-arab.jpg",
  },
  {
    id: "noctis", title: "NOCTIS GT", category: "Website", status: "Live", role: "Creator", language: "English",
    desc: "Car landing page: scroll through a carbon-bodied V8 grand tourer, frame by frame.",
    overview: "NOCTIS GT is a landing page for a car concept. The car is shown frame by frame as you scroll, with sections for design, performance and specs, and a reserve button.",
    features: ["Scroll-driven frame-by-frame car animation", "Design, performance and specs sections", "Loading screen", "Reserve call to action"],
    tags: ["Landing page", "Scroll animation", "Vercel"],
    live: "https://car-landingpage-nine.vercel.app/",
    image: "/live/car-landingpage-nine.jpg",
  },
  {
    id: "doctools", title: "DocTools", category: "Web App", status: "Live", role: "Creator", language: "English + Arabic",
    desc: "Image and file tools that run in the browser: compress, convert, resize, PDF, QR and ZIP.",
    overview: "DocTools is a set of 21 image and file tools that run entirely in the browser, so no file is uploaded. It compresses, converts and resizes images, compresses PDFs, converts PDF to Word, turns a website into a PDF, and makes QR codes and ZIP files. It installs as an app and works offline.",
    features: ["Image tools: compress, resize, convert", "PDF tools and website to PDF", "QR and ZIP tools", "Private: files stay in the browser", "English and Arabic, installable offline"],
    tags: ["JavaScript", "PWA", "Vercel"],
    live: "https://doctools-five.vercel.app/",
    image: "/live/doctools-five.jpg",
  },
  {
    id: "vinted", title: "Vinted-style Marketplace", category: "E-commerce", status: "Live", role: "Creator", language: "English + Arabic",
    desc: "Pre-loved fashion marketplace web app with desktop and mobile modes.",
    overview: "A responsive web app and PWA for buying and selling pre-loved fashion, with a sign-up flow, guest browsing and a switch between desktop and mobile views. The page is titled Vinted after the marketplace that inspired it.",
    features: ["Sign up or explore as guest", "Desktop and mobile view switch", "Buy and sell flow for pre-loved clothes", "PWA and responsive layout"],
    tags: ["PWA", "Marketplace", "Vercel"],
    live: "https://green-store-xi-wheat.vercel.app/",
    image: "/live/green-store-xi-wheat.jpg",
  },
  {
    id: "wanderlust", title: "Wanderlust Travel", category: "Website", status: "Live", role: "Creator", language: "English",
    desc: "Luxury travel site with a flight search, destinations, hotels and tour packages.",
    overview: "Wanderlust is a luxury travel and tours site. It has a booking widget for flights, hotels, holiday packages and experiences, popular destinations across Egypt, the Middle East and worldwide, a currency switch and an installable web app.",
    features: ["Booking widget: flights, hotels, packages, experiences", "Destinations in Egypt, the Middle East and worldwide", "Currency and language switch", "Installable PWA"],
    tags: ["PWA", "Travel", "Vercel"],
    live: "https://safar-mountainx.vercel.app/",
    image: "/live/safar-mountainx.jpg",
  },
  {
    id: "hikaya", title: "Hikaya (حكاية)", category: "Website", status: "Live", role: "Creator", language: "Arabic",
    desc: "Digital gift stories: a small site with your photos, songs and messages, sent as a link.",
    overview: "Hikaya turns photos, songs and messages into a small personal page that is delivered by link. Orders come in over WhatsApp, and customers can edit their own page afterwards.",
    features: ["Many gift templates with animation and touch", "Music that starts when the gift opens", "Optional password per gift", "Customer edit panel for photos and songs", "Installable as a PWA"],
    tags: ["Cloudflare Pages", "Supabase", "PWA"],
    live: "https://hikaya-story.pages.dev",
  },
  {
    id: "fulung", title: "FU LUNG", category: "E-commerce", status: "Live", role: "Owner", language: "Arabic",
    desc: "Arabic streetwear and oversize clothing store with ordering over WhatsApp.",
    overview: "FU LUNG is Mohamed's own streetwear brand and online store, written for the Egyptian market with a right-to-left layout and delivery information front and center.",
    features: ["Arabic RTL storefront", "Product collections and categories", "Order and support over WhatsApp", "Installable app prompt"],
    tags: ["Firebase Hosting", "RTL", "WhatsApp"],
    live: "https://fu-lung.web.app",
    image: "/projects/fulung-1.jpg",
    images: [1, 2, 3, 4, 5].map((n) => `/projects/fulung-${n}.jpg`),
  },
  {
    id: "nitrocode", title: "Nitro Code", category: "Desktop App", status: "Live site", role: "Creator", language: "English + Arabic",
    desc: "AI coding agent that turns written specs into working software, from the desktop.",
    overview: "Nitro Code is an AI coding agent with a desktop app and a product site. You describe what you want, and the agent writes and runs the code in sessions you can follow.",
    features: ["Session-based chat with a coding agent", "Desktop download and release notes", "English and Arabic site", "Free models available by default"],
    tags: ["TypeScript", "Desktop", "AI"],
    live: "https://nitro-code.web.app",
  },
  {
    id: "nitrolearn", title: "Nitro Learn", category: "Web App", status: "In development", role: "Owner", language: "Arabic + English",
    desc: "White-label course platform for academies: courses, lessons, quizzes and certificates.",
    overview: "Nitro Learn is a multi-tenant course platform. Each academy gets its own students, teachers and admins. It is still being built and has no public site yet, so the cover below is a title card, not a screenshot.",
    features: ["Courses, lessons and quizzes", "Student, teacher and admin roles", "Certificates and coupons", "Local payment providers for Egypt"],
    tags: ["Next.js", "Node.js", "MongoDB", "Docker"],
  },
  {
    id: "podcastbot", title: "Podcast Video Bot", category: "Bot", status: "Running", role: "Creator", language: "Arabic",
    desc: "Telegram bot that delivers podcast episodes as native videos, not links.",
    overview: "Built for Mohamed's video podcast. A listener taps an episode button and the bot sends the video itself inside Telegram. New videos posted in a private group register as episodes automatically.",
    features: ["Episodes delivered as video, not links", "Auto-registers new episodes", "Owner panel to rename, reorder and delete", "No server to run"],
    tags: ["Telegram", "Cloudflare Workers"],
    live: "https://t.me/VideoHosting66bot",
    liveLabel: "Open in Telegram",
  },
  {
    id: "botforge", title: "BotForge", category: "Web App", status: "Live (free tier)", role: "Owner, built with AI assistance", language: "Arabic + English",
    desc: "No-code Telegram bot builder: draw the conversation as a flow, test it, run it on free Cloudflare Workers.",
    overview: "BotForge lets you design a Telegram bot as a visual flow, chat with it in a built-in simulator, and deploy it to a Cloudflare Worker. The simulator and the live bot use the same flow engine. The code is public and MIT licensed.",
    features: ["Visual flow builder: triggers, messages with buttons, questions, conditions, tags", "In-browser simulator before deploying", "Broadcast to all subscribers or by tag", "Analytics: subscribers, messages per day, top steps", "Tests for the flow engine and the Worker"],
    tags: ["JavaScript", "Cloudflare Workers", "Telegram"],
    live: "https://instinctai-dev.github.io/botforge/",
    liveLabel: "Open BotForge",
    repo: "https://github.com/instinctai-dev/botforge",
    note: "Public repo on the instinctai-dev GitHub account.",
  },
  {
    id: "kalima", title: "Kalima Studio", category: "Web App", status: "Live (free)", role: "Owner, built with AI assistance", language: "Arabic + English",
    desc: "Arabic-first subtitles and reels studio that runs in the browser: transcribe, edit, burn in, export.",
    overview: "Upload a video, transcribe the speech with Whisper running in the browser, edit the subtitles and export the video with them burned in. With the default engine the video never leaves the device. The README lists its limits openly, for example that export runs in real time.",
    features: ["Whisper transcription in the browser, Arabic and English", "Subtitle editor with timeline", "Burn-in export to MP4 or WebM in 9:16, 1:1, 4:5, 16:9", "4 style presets and 6 Arabic fonts", "SRT, VTT and TXT export"],
    tags: ["JavaScript", "Whisper", "WebGPU"],
    live: "https://instinctai-dev.github.io/kalima-studio/",
    liveLabel: "Open Kalima Studio",
    repo: "https://github.com/instinctai-dev/kalima-studio",
    note: "Public repo on the instinctai-dev GitHub account.",
  },
  {
    id: "dukkan", title: "Dukkan (دكان)", category: "Web App", status: "Live demo", role: "Owner, built with AI assistance", language: "Arabic + English",
    desc: "Turn WhatsApp into a store: a catalog with one shareable link, orders on WhatsApp and a dashboard.",
    overview: "Dukkan is a small store manager for sellers who work through WhatsApp and Instagram. Customers order from a shareable storefront and the order arrives as a WhatsApp message and on an orders dashboard. Without a Supabase project it runs in a local demo mode.",
    features: ["Product catalog with photos, prices, stock", "Public storefront with one-tap WhatsApp checkout", "Orders dashboard and sales stats", "CSV export, delivery fee, multi-currency", "Installable PWA, Arabic RTL and English"],
    tags: ["JavaScript", "Supabase", "PWA"],
    live: "https://instinctai-dev.github.io/dukkan/",
    liveLabel: "Open Dukkan",
    repo: "https://github.com/instinctai-dev/dukkan",
    note: "Public repo on the instinctai-dev GitHub account.",
  },
  {
    id: "rakiza", title: "Rakiza ERP (ركيزة)", category: "Web App", status: "Demo build, live in demo mode", role: "Owner, built with AI assistance", language: "Arabic + English",
    desc: "Factory ERP as an installable web app: production, inventory, purchasing, sales, quality, maintenance and HR.",
    overview: "Rakiza is an ERP for a manufacturing plant, delivered as a PWA with a landing site. With no database configured it runs in demo mode on sample data stored in the browser. A real deployment needs a Supabase project. It has not been used by a real factory.",
    features: ["Modules: production work orders, inventory, purchasing, sales and invoices, quality, maintenance (OEE), HR and shifts", "Dashboard and CSV reports", "Role-based access (admin, manager, supervisor, operator, viewer) with row level security", "Audit log of changes", "Arabic RTL and English"],
    tags: ["JavaScript", "PWA", "Supabase"],
    live: "https://instinctai-dev.github.io/rakiza-erp/",
    liveLabel: "Open demo",
    repo: "https://github.com/instinctai-dev/rakiza-erp",
    note: "Public repo on the instinctai-dev GitHub account. Demo data only.",
  },
  {
    id: "mallpos", title: "MallPOS", category: "Desktop App", status: "Working build, not used in production", role: "Owner, built with AI assistance", language: "English + Arabic",
    desc: "Offline retail point of sale for Windows: selling, inventory, customers and reports.",
    overview: "MallPOS is a Windows desktop POS that works offline with a local SQLite file. It ships with demo products and sales so it can be tried, and the demo data can be wiped in Settings. The cover is a title card, not a screenshot.",
    features: ["POS with barcode or text search, discounts, tax, cash, card and wallet payments, 80mm receipts", "Sales history with returns that restore stock", "Inventory with stock adjustments and movement history", "Customers with loyalty points", "Reports: revenue, profit, tax, top products", "Roles: admin, manager, cashier; English and Arabic (RTL)"],
    tags: ["Electron", "React", "TypeScript", "SQLite"],
    repo: "https://github.com/instinctai-dev/mallpos-desktop",
    note: "Public repo on the instinctai-dev GitHub account.",
  },
  {
    id: "masrofi", title: "Masrofi (مصروفي)", category: "Mobile App", status: "Working build, not on an app store", role: "Owner, built with AI assistance", language: "Arabic",
    desc: "Offline Android expense tracker with budgets, reports and PDF/CSV export.",
    overview: "Masrofi is an Arabic RTL personal finance app that keeps all data on the device in SQLite. The APK is built by GitHub Actions and is signed with a debug key, so it is for direct install, not for Google Play. The cover is a title card, not a screenshot.",
    features: ["Expenses and income with categories, search and undo delete", "Monthly budget and savings goals with budget alerts", "Reports by week, month and year with charts", "PDF and CSV export, JSON backup and restore", "Dark mode and currency choice"],
    tags: ["Flutter", "Dart", "SQLite"],
    repo: "https://github.com/instinctai-dev/masrofi-expense-tracker",
    note: "Public repo on the instinctai-dev GitHub account.",
  },
];

export const projects: Project[] = seeds.map((s) => ({
  ...s,
  image: s.image ?? `/projects/${s.id}.webp`,
  full: s.image ?? `/projects/${s.id}-full.webp`,
  images: s.images ?? [s.image ?? `/projects/${s.id}-full.webp`],
}));

export const getProject = (id: string) => projects.find((p) => p.id === id);
