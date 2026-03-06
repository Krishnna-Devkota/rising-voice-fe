"use client";

import NewsCard from "../cards/news-card";
import SectionHeading from "../ui/section-heading";

// import SectionHeading from "@/components/SectionHeading";
// import NewsCard from "@/components/NewsCard";

// ─── Types ────────────────────────────────────────────────────────────────────

interface NewsCardItem {
  image: string;
  imageAlt?: string;
  category: string;
  timeAgo: string;
  title: string;
  excerpt?: string;
  href: string;
}

interface NewsSectionProps {
  category: string;
  items: NewsCardItem[];
  viewAllHref?: string;
  showViewAll?: boolean;
  columns?: 2 | 3 | 4; // grid columns
}



export function NewsSection({
  category,
  items,
  viewAllHref,
  showViewAll = true,
  columns = 3,
}: NewsSectionProps) {
  const colClass = {
    2: "grid-cols-1 sm:grid-cols-2",
    3: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3",
    4: "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4",
  }[columns];

  return (
    <section className="w-full">
      <SectionHeading 
        title={category}
        viewAllHref={viewAllHref ?? `/${category.toLowerCase()}`}
        showViewAll={showViewAll}
      />
      <div className={`grid ${colClass} gap-5 mt-5`}>
        {items.map((item, idx) => (
          <NewsCard
            key={item.title + idx}
            image={item.image}
            imageAlt={item.imageAlt}
            category={item.category}
            timeAgo={item.timeAgo}
            title={item.title}
            excerpt={item.excerpt}
            href={item.href}
          />
        ))}
      </div>
    </section>
  );
}

// ─── Multi-Section Page ───────────────────────────────────────────────────────
// Groups a flat array of news items by their `category` field automatically.

interface NewsSectionsProps {
  newsCardData: NewsCardItem[];
  columns?: 2 | 3 | 4;
  gap?: string; // Tailwind gap class between sections e.g. "gap-12"
  viewAllMap?: Record<string, string>; // { NATIONAL: "/national", SPORTS: "/sports" }
}

export default function NewsSections({
  newsCardData,
  columns = 3,
  gap = "gap-12",
  viewAllMap = {},
}: NewsSectionsProps) {
  // Group items by category, preserving insertion order
  const grouped = newsCardData.reduce<Record<string, NewsCardItem[]>>((acc, item) => {
    const key = item.category.toUpperCase();
    if (!acc[key]) acc[key] = [];
    acc[key].push(item);
    return acc;
  }, {});

  return (
    <div className={`flex flex-col ${gap} w-full`}>
      {Object.entries(grouped).map(([category, items]) => (
        <NewsSection
          key={category}
          category={category}
          items={items}
          viewAllHref={viewAllMap[category]}
          columns={columns}
        />
      ))}
    </div>
  );
}

// ─── Usage ────────────────────────────────────────────────────────────────────
//
// OPTION A — Auto-group by category from one flat array:
//
//   const newsCardData = [
//     { category: "NATIONAL", title: "...", image: "...", timeAgo: "2h ago", href: "/1" },
//     { category: "NATIONAL", title: "...", image: "...", timeAgo: "3h ago", href: "/2" },
//     { category: "SPORTS",   title: "...", image: "...", timeAgo: "1h ago", href: "/3" },
//     { category: "ECONOMY",  title: "...", image: "...", timeAgo: "5h ago", href: "/4" },
//   ];
//
//   <NewsSections
//     newsCardData={newsCardData}
//     columns={3}
//     viewAllMap={{ NATIONAL: "/national", SPORTS: "/sports", ECONOMY: "/economy" }}
//   />
//
//
// OPTION B — Render a single category section manually:
//
//   <NewsSection
//     category="NATIONAL"
//     items={newsCardData.filter(i => i.category === "NATIONAL")}
//     viewAllHref="/national"
//     columns={3}
//   />