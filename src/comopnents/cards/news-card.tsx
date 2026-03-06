import React from "react";
import Image from "next/image";
import Link from "next/link";

interface NewsCardProps {
  image: string;
  imageAlt?: string;
  category: string;
  timeAgo: string;
  title: string;
  excerpt?: string;
  href: string;
}

const NewsCard: React.FC<NewsCardProps> = ({
  image,
  imageAlt = "",
  category,
  timeAgo,
  title,
  excerpt,
  href,
}) => {
  return (
    <Link href={href} className="block group no-underline max-w-md">
      {/* Image */}
      <div className="relative w-full aspect-video overflow-hidden mb-3">
        <Image
          src={image}
          alt={imageAlt}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      {/* Meta */}
      <div className="flex items-center gap-3 mb-2">
        <span className="bg-blue-700 text-white text-xs font-bold uppercase tracking-wide px-2 py-0.5">
          {category}
        </span>
        <span className="text-gray-500 text-sm">{timeAgo}</span>
      </div>

      {/* Title */}
      <h3 className="text-gray-950 font-black text-lg leading-snug mb-2 group-hover:text-blue-700 transition-colors duration-200">
        {title}
      </h3>

      {/* Excerpt */}
      {excerpt && (
        <p className="text-gray-500 text-sm leading-relaxed line-clamp-2">
          {excerpt}
        </p>
      )}
    </Link>
  );
};

export default NewsCard;