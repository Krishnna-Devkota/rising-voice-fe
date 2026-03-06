"use client";

import { useRouter } from "next/navigation";
import Image from "next/image";

interface HeroBannerTag {
  label: string;
  variant?: "breaking" | "default";
  href?: string;
}

interface HeroBannerProps {
  imageUrl: string;
  imageAlt?: string;
  tags?: HeroBannerTag[];
  title: string;
  excerpt?: string;
  author?: string;
  timeAgo?: string;
  views?: string;
  href?: string;
  height?: string; // Tailwind height class e.g. "h-[520px]" or "h-screen"
}

export default function HeroBanner({
  imageUrl,
  imageAlt = "Hero image",
  tags = [],
  title,
  excerpt,
  author,
  timeAgo,
  views,
  href = "/",
  height = "h-[520px]",
}: HeroBannerProps) {
  const router = useRouter();

  return (
    <>
      <div
        className={`relative w-full ${height} overflow-hidden cursor-pointer group`}
        onClick={() => router.push(href)}
      >
        {/* ── Background Image ── */}
        <Image
          src={imageUrl}
          alt={imageAlt}
          fill
          priority
          className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.02]"
        />

        {/* ── Dark gradient overlay ── */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

        {/* ── Content ── */}
        <div className="absolute inset-0 flex flex-col justify-center px-8 pb-10 max-w-2xl">

          {/* Tags */}
          {tags.length > 0 && (
            <div className="flex items-center gap-2 mb-3 hero-tag">
              {tags.map((tag, i) => (
                <span
                  key={i}
                  onClick={(e) => { e.stopPropagation(); tag.href && router.push(tag.href); }}
                  className={[
                    "text-[11px] font-bold tracking-widest uppercase px-2.5 py-[3px] cursor-pointer",
                    tag.variant === "breaking"
                      ? "bg-[#2563eb] text-white hover:bg-[#1e40af]"
                      : "bg-white/15 text-white hover:bg-white/25",
                    "transition-colors duration-150",
                  ].join(" ")}
                >
                  {tag.label}
                </span>
              ))}
            </div>
          )}

          {/* Title */}
          <h1
            className="hero-title text-white font-black uppercase leading-[1.05] mb-3 text-5xl"
          >
            {title}
          </h1>

          {/* Excerpt */}
          {excerpt && (
            <p
              className="hero-excerpt text-white/75 text-sm leading-snug mb-4 max-w-lg"
              style={{ fontFamily: "'Barlow', sans-serif" }}
            >
              {excerpt}
            </p>
          )}

          {/* Meta: author · time · views */}
          {(author || timeAgo || views) && (
            <div
              className="hero-meta flex items-center gap-2 text-white/55 text-[12px] font-semibold uppercase tracking-wider"
              style={{ fontFamily: "'Barlow', sans-serif" }}
            >
              {author && <span className="text-white/80">{author}</span>}
              {author && (timeAgo || views) && <span className="text-white/30">•</span>}
              {timeAgo && <span>{timeAgo}</span>}
              {timeAgo && views && <span className="text-white/30">•</span>}
              {views && (
                <span className="flex items-center gap-1">
                  {/* eye icon */}
                  <svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                  {views}
                </span>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
}

// ─── Usage ────────────────────────────────────────────────────────────────────
//
// <HeroBanner
//   imageUrl="/images/hero.jpg"
//   tags={[
//     { label: "Breaking", variant: "breaking", href: "/breaking" },
//     { label: "National", href: "/national" },
//   ]}
//   title="Nepal Government Announces Major Infrastructure Development Plan"
//   excerpt="The government unveiled a comprehensive plan to build new highways, bridges, and hydropower projects across the country."
//   author="Priya Shrestha"
//   timeAgo="2h ago"
//   views="18.4K"
//   href="/articles/infrastructure-plan"
//   height="h-[520px]"
// />