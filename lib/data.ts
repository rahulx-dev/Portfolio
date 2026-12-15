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
  features: string[];
  detailedFeatures?: ProductFeature[];
  screenshots?: ScreenshotItem[];
  highlights?: ProductHighlight[];
  steps?: ProductStep[];
}

export const SITE_METADATA = {
  title: "Lucky — Android & Web App Developer",
  description:
    "Android and web developer in Bokaro, India. I design, build, and ship apps end to end clean interfaces, offline first mobile apps, and fast web software.",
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
    {
      label: "LINKEDIN",
      href: "https://www.linkedin.com/in/rahul-mahato-46111234a/",
    },
  ],
};

export const GYM_APK_URL =
  "https://www.mediafire.com/file/he2bza6i57nxqhi/Royal-Gym-v1.0.8-Universal.apk/file";

export const GYM_INSTAGRAM_URL = "https://instagram.com/npx_li";

export const ABOUT_COPY =
  "Developer from Jharkhand, India. I build Android and web apps end to end no bloat, just software that ships.";

export const PROJECTS: ProjectItem[] = [
  {
    id: "arise",
    slug: "arise",
    name: "ARISE",
    tagline: "Fitness tracker with workout gated app blocking.",
    year: "2027",
    type: "MOBILE APP",
    metaStatus: "ACTIVE DEV",
    whatItIs: [
      "Pairs daily workouts with screen-time discipline.",
      "Complete exercise targets to unlock restricted apps on your phone.",
    ],
    builtWith: ["React Native", "TypeScript", "Tailwind CSS", "Expo", "SQLite"],
    status: "In development • Launching 2027",
  },
  {
    id: "gym-management",
    slug: "gym-management",
    name: "Gym Management",
    tagline: "Offline Android app for member dues and WhatsApp reminders.",
    year: "2026",
    type: "ANDROID APP",
    metaStatus: "RELEASED",
    whatItIs: [
      "Built for gym owners to track members, calculate monthly dues, and send one tap WhatsApp reminders without spreadsheets.",
    ],
    builtWith: ["React Native", "Expo", "SQLite", "TypeScript"],
    status: "Android APK available for download.",
  },
];

export const PRODUCTS: ProductItem[] = [
  {
    id: "gym-management",
    slug: "gym-management",
    name: "Royal Gym",
    tagline: "The register book is retired.",
    tag: "v1.0.8 APK",
    type: "ANDROID APP",
    metaStatus: "AVAILABLE",
    downloadUrl: GYM_APK_URL,
    buttonText: "Download / Update APK (v1.0.8)",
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
          "Send ready-made due reminders to pending members directly through WhatsApp—no manual typing.",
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
        caption: "HOME — COLLECTED VS PENDING",
        alt: "Royal Gym home dashboard showing collected and pending fees",
      },
      {
        src: "/gym/02-members-list.jpg",
        caption: "MEMBERS — PAID & PENDING FILTERS",
        alt: "Royal Gym members list filtered by paid and pending fees",
      },
      {
        src: "/gym/03-member-details.jpg",
        caption: "PROFILE — PLAN, DUES & HISTORY",
        alt: "Royal Gym member profile displaying active plan, dues, and payment history",
      },
      {
        src: "/gym/04-add-member.jpg",
        caption: "ADD MEMBER — PLANS & DISCOUNTS",
        alt: "Royal Gym add member screen with plan and discount options",
      },
      {
        src: "/gym/05-payments.jpg",
        caption: "PAYMENTS — UPI VS CASH SPLIT",
        alt: "Royal Gym payments overview showing UPI and cash breakdown",
      },
      {
        src: "/gym/06-fee-receipt.jpg",
        caption: "RECEIPT — SHARE ON WHATSAPP",
        alt: "Royal Gym digital receipt ready to share on WhatsApp",
      },
      {
        src: "/gym/07-settings.jpg",
        caption: "SETTINGS — PLANS & BACKUP",
        alt: "Royal Gym settings for fee plans, policies, and local backup",
      },
      {
        src: "/gym/08-welcome-setup.jpg",
        caption: "FIRST RUN — GYM & RATES",
        alt: "Royal Gym onboarding screen to configure gym name and fee rates",
      },
      {
        src: "/gym/09-activation.jpg",
        caption: "ACTIVATION — SINGLE DEVICE LOCK",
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
