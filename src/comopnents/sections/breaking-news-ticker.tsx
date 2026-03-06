"use client";

interface TickerItem {
  id: string | number;
  text: string;
}

interface BreakingNewsTickerProps {
  items?: TickerItem[];
  label?: string;
  speed?: number; // seconds for one full cycle — lower = faster
  separator?: string;
  className?: string;
}

const DEFAULT_ITEMS: TickerItem[] = [
  { id: 1, text: "PM holds bilateral meeting with Indian counterpart" },
  { id: 2, text: "NEPSE index rises by 45 points in morning trading" },
  { id: 3, text: "Nepal receives $200M World Bank grant for climate projects" },
  { id: 4, text: "Cabinet approves new education policy for 2025" },
  { id: 5, text: "Heavy rainfall warning issued for eastern districts" },
];

export default function BreakingNewsTicker({
  items = DEFAULT_ITEMS,
  label = "BREAKING",
  speed = 30,
  separator = "•",
  className = "",
}: BreakingNewsTickerProps) {
  // Duplicate so the loop is seamless
  const tickerItems = [...items, ...items];

  return (
    <>
      <style>{`
        @keyframes ticker {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .ticker-track {
          animation: ticker ${speed}s linear infinite;
          will-change: transform;
        }
        .ticker-track:hover {
          animation-play-state: paused;
        }
      `}</style>

      <div className={`w-full flex items-center bg-[#1a1a1a] h-9 overflow-hidden ${className}`}>

        {/* BREAKING label */}
        <div className="flex-shrink-0 h-full flex items-center px-4 bg-[#2563eb]">
          <span className="text-white text-[11px] font-black tracking-widest uppercase">
            {label}
          </span>
        </div>

        {/* Scrolling area */}
        <div className="flex-1 overflow-hidden relative h-full flex items-center">

          {/* Fade edges */}
          <div className="absolute left-0 top-0 h-full w-8 z-10 bg-gradient-to-r from-[#1a1a1a] to-transparent pointer-events-none" />
          <div className="absolute right-0 top-0 h-full w-8 z-10 bg-gradient-to-l from-[#1a1a1a] to-transparent pointer-events-none" />

          <div className="ticker-track flex items-center whitespace-nowrap pl-6">
            {tickerItems.map((item, index) => (
              <span key={`${item.id}-${index}`} className="inline-flex items-center">
                <span className="text-[13px] text-gray-700 font-medium tracking-wide">
                  {item.text}
                </span>
                <span className="text-gray-700 text-xs select-none mx-5">
                  {separator}
                </span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
