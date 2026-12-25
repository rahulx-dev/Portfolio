export interface ProjectItem {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  year: string;
  type: string;
  metaStatus: string;
  whatItIs: string[];
  builtWith: string[];
  status: string;
}

export interface ProductFeature {
  title: string;
  description: string;
}

export interface ScreenshotItem {
  src: string;
  caption: string;
  alt: string;
}

export interface ProductHighlight {
  stat: string;
  label: string;
}

export interface ProductStep {
  title: string;
  description: string;
}

export interface ProductItem {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  tag: string;
  type: string;
  metaStatus: string;
  downloadUrl?: string;
  isDownloadDisabled?: boolean;
  buttonText: string;
  intro?: string;
  featuresHeading?: string;
  stepsHeading?: string;
  features: string[];
  detailedFeatures?: ProductFeature[];
  screenshots?: ScreenshotItem[];
  highlights?: ProductHighlight[];
  steps?: ProductStep[];
}

export const SITE_METADATA = {
  title: "Lucky, LUCKYXDEV | Android & Web App Developer",
  description:
    "LUCKYXDEV: Lucky builds Android and web apps people actually use. Clean, fast and shipped end to end.",
  url: "https://luckyxdev.me",
  author: "Lucky",
  displayName: "Lucky",
  handle: "luckyxdev",
  location: "Bokaro, India",
  copyrightYear: "2026",
  socials: [
    {
      label: "GITHUB",
      href: "https://github.com/rahulx-dev",
    },
  ],
};

export const GYM_APK_URL =
  "https://www.mediafire.com/file/3i695ruohq287rf/RoyalGym-v1.0.9-release.apk/file";

export const SANDIP_CHICKEN_APK_URL =
  "https://www.mediafire.com/file/p443v6j2w52a5ft/app-release.apk/file";

export const GYM_INSTAGRAM_URL = "https://instagram.com/npx_li";

export const ABOUT_COPY =
  "Developer from Jharkhand, India. I build Android and web apps end to end. No bloat, just software that ships.";

export const PROJECTS: ProjectItem[] = [
  {
    id: "gym-management",
    slug: "gym-management",
    name: "Royal Gym",
    tagline: "Offline Android app for member dues, receipts, and WhatsApp reminders.",
    year: "2026",
    type: "ANDROID APP",
    metaStatus: "RELEASED",
    whatItIs: [
      "Built for gym owners to track members, calculate monthly dues, and send one-tap WhatsApp reminders without spreadsheets.",
    ],
    builtWith: ["React Native", "Expo", "SQLite", "TypeScript"],
    status: "Android APK v1.0.9 available for download.",
  },
  {
    id: "sandip-chicken",
    slug: "sandip-chicken",
    name: "Sandip Chicken",
    tagline: "Offline credit ledger for poultry retail.",
    year: "2026",
    type: "ANDROID APP",
    metaStatus: "RELEASED",
    whatItIs: [
      "Offline-first Android ledger built for poultry retail counters.",
      "Record cash, UPI, and kg credit sales, track balances, and send WhatsApp reminders on-device.",
    ],
    builtWith: ["React Native", "Expo", "SQLite", "TypeScript"],
    status: "Android APK v1.0.5 available for download.",
  },
  {
    id: "arise",
    slug: "arise",
    name: "ARISE",
    tagline: "Fitness tracker with workout-gated app blocking.",
    year: "COMING SOON",
    type: "MOBILE APP",
    metaStatus: "COMING SOON",
    whatItIs: [
      "Pairs daily workouts with screen-time discipline.",
      "Complete exercise targets to unlock restricted apps on your phone.",
    ],
    builtWith: ["React Native", "TypeScript", "Expo", "SQLite"],
    status: "In development • Coming soon",
  },
];

export const PRODUCTS: ProductItem[] = [
  {
    id: "gym-management",
    slug: "gym-management",
    name: "Royal Gym",
    tagline: "The register book is retired.",
    tag: "v1.0.9 APK",
    type: "ANDROID APP",
    metaStatus: "AVAILABLE",
    downloadUrl: GYM_APK_URL,
    buttonText: "Download / Update APK (v1.0.9)",
    intro:
      "Offline-first Android app that replaces gym registers. Track member dues, settle payments, share digital receipts, and send WhatsApp reminders on-device.",
    features: [
      "Multi-month billing with automatic advance rollovers",
      "Instant UPI & cash fee settlement",
      "Numbered digital receipts via WhatsApp",
      "One-tap WhatsApp fee reminders",
      "Live revenue & pending dues breakdown",
      "100% offline with single-device activation",
    ],
    detailedFeatures: [
      {
        title: "Smart multi-month billing",
        description:
          "1, 3, and 12 month plans with admission fees and discounts. Advance payments roll into the next cycle automatically.",
      },
      {
        title: "Instant fee settlement",
        description:
          "Record UPI or cash in two taps, including partial payments. Pending balances stay accurate to the rupee.",
      },
      {
        title: "Digital fee receipts",
        description:
          "Generates a numbered slip with plan, amount, mode, and balance. Share on WhatsApp or print in one tap.",
      },
      {
        title: "One-tap WhatsApp reminders",
        description:
          "Send ready-made due reminders to pending members directly through WhatsApp with no manual typing.",
      },
      {
        title: "Real-time revenue analytics",
        description:
          "Live collected vs pending totals, UPI/cash split, and downloadable monthly statements straight from local records.",
      },
      {
        title: "100% offline & private",
        description:
          "Everything stays on your phone. Zero servers, zero monthly fees, with absent-month rules and device lock.",
      },
    ],
    highlights: [
      { stat: "100%", label: "OFFLINE ON-DEVICE" },
      { stat: "₹0", label: "CLOUD FEES" },
      { stat: "1 TAP", label: "WHATSAPP REMINDERS" },
      { stat: "2 MIN", label: "DESK SETUP" },
    ],
    screenshots: [
      {
        src: "/gym/01-home-overview.jpg",
        caption: "HOME: COLLECTED VS PENDING",
        alt: "Royal Gym home dashboard showing collected and pending fees",
      },
      {
        src: "/gym/02-members-list.jpg",
        caption: "MEMBERS: PAID & PENDING FILTERS",
        alt: "Royal Gym members list filtered by paid and pending fees",
      },
      {
        src: "/gym/03-member-details.jpg",
        caption: "PROFILE: PLAN, DUES & HISTORY",
        alt: "Royal Gym member profile displaying active plan, dues, and payment history",
      },
      {
        src: "/gym/04-add-member.jpg",
        caption: "ADD MEMBER: PLANS & DISCOUNTS",
        alt: "Royal Gym add member screen with plan and discount options",
      },
      {
        src: "/gym/05-payments.jpg",
        caption: "PAYMENTS: UPI VS CASH SPLIT",
        alt: "Royal Gym payments overview showing UPI and cash breakdown",
      },
      {
        src: "/gym/06-fee-receipt.jpg",
        caption: "RECEIPT: SHARE ON WHATSAPP",
        alt: "Royal Gym digital receipt ready to share on WhatsApp",
      },
      {
        src: "/gym/07-settings.jpg",
        caption: "SETTINGS: PLANS & BACKUP",
        alt: "Royal Gym settings for fee plans, policies, and local backup",
      },
      {
        src: "/gym/08-welcome-setup.jpg",
        caption: "FIRST RUN: GYM & RATES",
        alt: "Royal Gym onboarding screen to configure gym name and fee rates",
      },
      {
        src: "/gym/09-activation.jpg",
        caption: "ACTIVATION: SINGLE DEVICE LOCK",
        alt: "Royal Gym offline one-time device activation screen",
      },
    ],
    steps: [
      {
        title: "Activate",
        description:
          "Enter your one-time key to unlock the app for your device, offline.",
      },
      {
        title: "Set rates",
        description:
          "Add your gym name, monthly plan, and admission fee in two minutes.",
      },
      {
        title: "Run the desk",
        description:
          "Track members, settle dues, share receipts, and retire the register.",
      },
    ],
  },
  {
    id: "sandip-chicken",
    slug: "sandip-chicken",
    name: "Sandip Chicken",
    tagline: "Zero paper khata. Built for the counter.",
    tag: "v1.0.5 APK",
    type: "ANDROID APP",
    metaStatus: "AVAILABLE",
    downloadUrl: SANDIP_CHICKEN_APK_URL,
    buttonText: "Download APK (v1.0.5)",
    intro:
      "Offline credit ledger for poultry retail. Log cash, UPI, and kg credit sales in seconds, send WhatsApp due reminders, and back up safely offline.",
    featuresHeading: "Built for poultry retail.",
    stepsHeading: "Ready in 2 minutes",
    features: [
      "Daily Sale counter flow (250g to 2kg presets)",
      "Weight-based credit entries in kg or g",
      "Whole-rupee rounding with exact paise math",
      "Instant customer search by name or mobile",
      "One-tap WhatsApp due reminders",
      "Password-encrypted offline ledger backups",
    ],
    detailedFeatures: [
      {
        title: "Daily Sale Flow",
        description:
          "Log Cash, UPI, or Due orders in under 3 taps using 250g to 2kg quick weight chips.",
      },
      {
        title: "Credit by Weight",
        description:
          "Select saved Rs/kg rates, enter kg or grams, and accept partial upfront cash or UPI.",
      },
      {
        title: "Whole-Rupee Math",
        description:
          "Calculates kg rates in paise and rounds balances cleanly to whole rupees.",
      },
      {
        title: "Customer Statements",
        description:
          "Search by name or mobile, filter active credit accounts, and review dated slips.",
      },
      {
        title: "WhatsApp Reminders",
        description:
          "Send pre-filled payment reminders with Outstanding Balance and UPI ID in one tap.",
      },
      {
        title: "Encrypted Backups",
        description:
          "Zero servers. Export password-protected backups anytime and restore on a new phone.",
      },
    ],
    highlights: [
      { stat: "100%", label: "OFFLINE SQLITE" },
      { stat: "3 TAPS", label: "COUNTER ENTRY" },
      { stat: "AES", label: "ENCRYPTED BACKUP" },
      { stat: "1 TAP", label: "WHATSAPP REMINDER" },
    ],
    screenshots: [
      {
        src: "/sandip/01-dashboard.png",
        caption: "DASHBOARD: OUTSTANDING & ACTIVITY",
        alt: "Sandip Chicken dashboard showing total outstanding balance, today credit, and recent activity",
      },
      {
        src: "/sandip/02-daily-sale.png",
        caption: "DAILY SALE: WEIGHT & PAID OR DUE",
        alt: "Sandip Chicken daily sale screen with weight chips and Paid or Due actions",
      },
      {
        src: "/sandip/03-credit-sale.png",
        caption: "CREDIT SALE: KG RATE & PARTIAL PAY",
        alt: "Sandip Chicken new credit sale screen with kg or gram rate calculation",
      },
      {
        src: "/sandip/04-customers.png",
        caption: "CUSTOMERS: SEARCH & CREDIT FILTER",
        alt: "Sandip Chicken customers directory filtered by all and on-credit balances",
      },
      {
        src: "/sandip/05-statement.png",
        caption: "STATEMENT: BALANCES & WHATSAPP",
        alt: "Sandip Chicken customer statement with outstanding balance and WhatsApp reminder",
      },
      {
        src: "/sandip/06-settings.png",
        caption: "SETTINGS: RATES & ENCRYPTED BACKUP",
        alt: "Sandip Chicken settings for products, daily rates, and encrypted backup restore",
      },
    ],
    steps: [
      {
        title: "Set daily rates",
        description:
          "Add products and Rs/kg rates in Settings once.",
      },
      {
        title: "Log sales fast",
        description:
          "Record cash, UPI, or credit sales by weight in 3 taps.",
      },
      {
        title: "Collect & back up",
        description:
          "Send WhatsApp due reminders and keep encrypted backups safe.",
      },
    ],
  },
  {
    id: "arise",
    slug: "arise",
    name: "ARISE",
    tagline: "Fitness app with OS level app blocking.",
    tag: "COMING SOON",
    type: "MOBILE APP",
    metaStatus: "IN DEVELOPMENT",
    isDownloadDisabled: true,
    buttonText: "APK COMING SOON",
    features: [
      "Workout to unlock app restriction engine",
      "Streak based daily habit tracking",
      "100% on device data privacy",
    ],
  },
];
