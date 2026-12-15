"use client";

import { useState } from "react";

interface GuideStep {
  num: string;
  tab: string;
  title: string;
  summary: string;
  points: { label: string; detail: string }[];
}

const GUIDE_STEPS: GuideStep[] = [
  {
    num: "01",
    tab: "Settings Setup",
    title: "Step 1 — Initial Setup (Settings)",
    summary: "Configure your gym identity, plans, and reminder defaults once.",
    points: [
      {
        label: "Gym Profile",
        detail: "Add your Gym Name, Address, and Phone number for receipts and statements.",
      },
      {
        label: "Plans & Admission",
        detail:
          "Set up custom Membership Plans (1M / 3M / 12M or custom durations) and a one-time Admission Fee.",
      },
      {
        label: "Policies & Templates",
        detail:
          "Enable Daily Overdue Notifications, Absent Month Policy, and customize your WhatsApp Reminder Template using {name}, {amount}, and {gym}.",
      },
    ],
  },
  {
    num: "02",
    tab: "Dashboard",
    title: "Step 2 — Daily Dashboard (Home)",
    summary: "Track daily fee status and collect dues without leaving Home.",
    points: [
      {
        label: "Live Status Filters",
        detail:
          "View live Active, Paid, Pending, and Due Soon counts at the top—tap any count to filter immediately.",
      },
      {
        label: "1-Tap Quick Pay",
        detail: "Collect overdue fees in one tap using the blue Checkmark (✓) Quick Pay button.",
      },
      {
        label: "Offline WhatsApp Reminders",
        detail:
          "Tap the reminder icon (💬) to generate a pre-filled WhatsApp fee message anytime, even offline.",
      },
    ],
  },
  {
    num: "03",
    tab: "Members",
    title: "Step 3 — Members & Smart Discounts (Members)",
    summary: "Fast member enrollment, transparent discounts, and quick swipe actions.",
    points: [
      {
        label: "Enroll with +",
        detail:
          "Add member photo, optional phone number, Special Discount (clearly labeled Waived or Discounted instead of Paid), Pay Later toggle, or backdated Joining Date (Paid Up To Today).",
      },
      {
        label: "Due 3d Filter",
        detail: "Use the Due 3d filter pill to spot upcoming plan expiries before they turn overdue.",
      },
      {
        label: "Row Swipe Actions",
        detail: "Swipe any member row for instant Pay, WhatsApp reminder, or Call.",
      },
    ],
  },
  {
    num: "04",
    tab: "Profile Actions",
    title: "Step 4 — Member Profile Actions",
    summary: "Handle fee settlements, waivers, and inactive members cleanly.",
    points: [
      {
        label: "Clear Due / Pay Advance",
        detail: "Record full, partial, or advance multi-month payments straight from a member profile.",
      },
      {
        label: "Swipe to Wipe + Undo",
        detail:
          "Swipe the due/advance banner to clear accidental balances cleanly—protected by a 3-second Undo bar.",
      },
      {
        label: "Waive & Archive",
        detail:
          "Tap Waive This Month's Fee to skip only the current cycle while keeping unpaid admission intact, or Archive/Restore members without losing payment history.",
      },
    ],
  },
  {
    num: "05",
    tab: "Payments & Slips",
    title: "Step 5 — Payments, Detailed Slips & Refunds (Payments)",
    summary: "Itemized thermal-style receipts, monthly statements, and clean refunds.",
    points: [
      {
        label: "Collection Filters & PDF",
        detail:
          "Browse monthly collections by All, UPI, Cash, or Partial, and download Monthly PDF Statements anytime.",
      },
      {
        label: "Thermal Receipt Slip",
        detail:
          "Tap any transaction to view Payment Type, Member ID, Validity, and FEE SUMMARY (Plan, Admission, Discount, Advance, Balance) with WhatsApp image/text sharing and PDF printing.",
      },
      {
        label: "Cancel & Refund",
        detail: "Issue full or advance refunds directly via Cancel & Refund Payment.",
      },
    ],
  },
  {
    num: "06",
    tab: "Backups",
    title: "Step 6 — Data Safety & Backups (Settings)",
    summary: "Keep local records backed up and transfer cleanly to a new phone.",
    points: [
      {
        label: "Export Full Backup (JSON)",
        detail:
          "Regularly save a full backup (members, photos, receipts, plans) to Downloads or Google Drive.",
      },
      {
        label: "Export Payment Ledger (CSV)",
        detail: "Export clean CSV sheets whenever needed for Excel or Google Sheets.",
      },
      {
        label: "Switching Phones",
        detail:
          "Install and activate Royal Gym on your new phone, then import your .json file via Restore from Backup.",
      },
    ],
  },
];

export default function RoyalGymGuide() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section id="user-guide" className="mb-20 sm:mb-28 scroll-mt-24">
      <div className="mb-10">
        <p className="font-mono-label text-xs sm:text-sm text-[#A3E635] tracking-widest mb-3">
          USER GUIDE
        </p>
        <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-white tracking-tight uppercase mb-3">
          How to use Royal Gym
        </h2>
        <p className="font-body text-sm sm:text-base text-[#A3A3A3]">
          Step-by-step workflow from initial setup to backups.
        </p>
      </div>

      {/* Desktop quick-jump step tabs */}
      <div className="hidden md:flex flex-wrap gap-2 mb-6" role="tablist" aria-label="User Guide steps">
        {GUIDE_STEPS.map((step, index) => {
          const active = openIndex === index;
          return (
            <button
              key={step.num}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setOpenIndex(index)}
              className={`min-h-[44px] px-4 py-2 font-mono-label text-xs tracking-wider border transition-colors cursor-pointer ${
                active
                  ? "bg-[#A3E635] text-[#0A0A0A] border-[#A3E635] font-bold"
                  : "bg-[#141414] text-[#A3A3A3] border-[#262626] hover:border-[#A3E635] hover:text-white"
              }`}
            >
              {step.num} • {step.tab}
            </button>
          );
        })}
      </div>

      {/* Accordion list (works cleanly on mobile + syncs with desktop tabs) */}
      <div className="space-y-3">
        {GUIDE_STEPS.map((step, index) => {
          const isOpen = openIndex === index;
          return (
            <div
              key={step.num}
              className={`bg-[#141414] border transition-colors ${
                isOpen ? "border-[#A3E635]/70" : "border-[#262626]"
              }`}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? -1 : index)}
                className="w-full min-h-[56px] px-6 py-4 flex items-center justify-between gap-4 text-left cursor-pointer"
              >
                <div className="flex items-center gap-4">
                  <span className="font-mono-label text-xs text-[#A3E635] font-bold shrink-0">
                    {step.num}
                  </span>
                  <div>
                    <h3 className="font-heading text-lg sm:text-xl font-bold text-white">
                      {step.title}
                    </h3>
                    <p className="font-body text-xs sm:text-sm text-[#8F8F8F] mt-0.5">
                      {step.summary}
                    </p>
                  </div>
                </div>
                <span
                  className="font-mono-label text-sm text-[#A3E635] shrink-0"
                  aria-hidden="true"
                >
                  {isOpen ? "−" : "+"}
                </span>
              </button>

              {isOpen && (
                <div className="px-6 pb-6 pt-2 border-t border-[#262626]">
                  <ul className="space-y-3.5 mt-3">
                    {step.points.map((pt) => (
                      <li key={pt.label} className="flex items-start gap-3">
                        <span
                          className="font-mono-label text-[#A3E635] text-xs pt-1 shrink-0"
                          aria-hidden="true"
                        >
                          ✦
                        </span>
                        <p className="font-body text-sm sm:text-base text-[#D4D4D4] leading-relaxed">
                          <span className="text-white font-medium">{pt.label}: </span>
                          {pt.detail}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
