"use client";

import { useRouter, usePathname } from "next/navigation";
import React from "react";

interface NavItem {
  id: string;
  label: string;
  href: string;
  isUtility?: boolean;
  icon?: React.ReactNode;
}

interface NewsNavTabsProps {
  items?: NavItem[];
}

function RadioIcon() {
  return (
    <svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="2" fill="currentColor" />
      <path d="M16.24 7.76a6 6 0 0 1 0 8.49m-8.48-.01a6 6 0 0 1 0-8.49" />
    </svg>
  );
}

function TrendingUpIcon() {
  return (
    <svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
      <polyline points="17 6 23 6 23 12" />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg width={14} height={14} viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}

const DEFAULT_NAV_ITEMS: NavItem[] = [
  { id: "home",          label: "HOME",          href: "/"              },
  { id: "national",      label: "NATIONAL",      href: "/national"      },
  { id: "provincial",    label: "PROVINCIAL",    href: "/provincial"    },
  { id: "international", label: "INTERNATIONAL", href: "/international" },
  { id: "economy",       label: "ECONOMY",       href: "/economy"       },
  { id: "society",       label: "SOCIETY",       href: "/society"       },
  { id: "sports",        label: "SPORTS",        href: "/sports"        },
  { id: "entertainment", label: "ENTERTAINMENT", href: "/entertainment" },
  { id: "technology",    label: "TECHNOLOGY",    href: "/technology"    },
  { id: "opinion",       label: "OPINION",       href: "/opinion"       },
  // Utility Items
  { 
    id: "live", 
    label: "LIVE", 
    href: "/live", 
    isUtility: true, 
    icon: (
      <span className="flex items-center gap-1.5">
        <span className="relative flex items-center justify-center w-4 h-4">
          <span className="absolute w-3 h-3 rounded-full bg-white/40" />
          <span className="live-dot relative w-2 h-2 rounded-full bg-white" />
        </span>
        <RadioIcon />
      </span>
    )
  },
  { 
    id: "forex", 
    label: "FOREX", 
    href: "/forex", 
    isUtility: true, 
    icon: <TrendingUpIcon /> 
  },
  { 
    id: "bookmarks", 
    label: "", 
    href: "/bookmarks", 
    isUtility: true, 
    icon: <StarIcon /> 
  },
];

export default function NewsNavTabs({
  items = DEFAULT_NAV_ITEMS,
}: NewsNavTabsProps) {
  const router = useRouter();
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  const mainItems = items.filter(item => !item.isUtility);
  const utilityItems = items.filter(item => item.isUtility);

  return (
    <>
      <style>{`
        @keyframes livePulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50%       { opacity: 0.3; transform: scale(0.55); }
        }
        .live-dot { animation: livePulse 1.3s ease-in-out infinite; }
      `}</style>

      <nav className="w-full bg-[#2563eb]" aria-label="Main Navigation">
        <div
          role="tablist"
          className="flex items-center h-10 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {/* ── Nav Tabs ── */}
          {mainItems.map((item) => (
            <button
              key={item.id}
              role="tab"
              aria-selected={isActive(item.href)}
              onClick={() => router.push(item.href)}
              className={[
                "flex items-center h-10 px-3 text-[13px] font-bold tracking-wider whitespace-nowrap transition-all duration-150 border-b-2 cursor-pointer",
                isActive(item.href)
                  ? "bg-[#1e40af] text-white border-white"
                  : "text-white/85 border-transparent hover:bg-white/10 hover:text-white",
              ].join(" ")}
            >
              {item.label}
            </button>
          ))}

          {/* ── Utility Badges ── */}
          {utilityItems.length > 0 && (
            <div className="ml-auto flex items-center shrink-0">
              {utilityItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => router.push(item.href)}
                  className={[
                    "flex items-center gap-1.5 h-10 px-3 text-[13px] font-bold tracking-wider text-white border-l border-white/25 hover:bg-white/10 transition-colors duration-150 cursor-pointer",
                    item.id === "bookmarks" ? "justify-center" : ""
                  ].join(" ")}
                >
                  {item.icon}
                  {item.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>
    </>
  );
}

// ─── Usage ────────────────────────────────────────────────────────────────────
//
// In app/layout.tsx (or any server/client component):
//
//   import NewsNavTabs from "@/components/NavTabs";
//   <NewsNavTabs />
//
// Custom routes:
//   const myItems = [
//     { id: "home",    label: "HOME",    href: "/" },
//     { id: "news",    label: "NEWS",    href: "/news" },
//     { id: "sports",  label: "SPORTS",  href: "/sports" },
//   ];
//   <NewsNavTabs items={myItems} showForex={false} />
//
// Active tab is auto-detected from the current URL via usePathname().