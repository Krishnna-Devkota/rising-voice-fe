import React from "react";
import Image from "next/image";
import Link from "next/link";

interface NewsListItemProps {
    image: string;
    imageAlt?: string;
    category: string;
    title: string;
    timeAgo: string;
    href: string;
}

const NewsListItem: React.FC<NewsListItemProps> = ({
    image,
    imageAlt = "",
    category,
    title,
    timeAgo,
    href,
}) => {
    return (
        <>  
        <Link href={href} className="flex gap-4 group no-underline ">
            {/* Thumbnail */}
            <div className="relative w-24 h-20 flex-shrink-0 overflow-hidden">
                <Image
                    src={image}
                    alt={imageAlt}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
            </div>

            {/* Content */}
            <div className="flex flex-col justify-center gap-1">
                <span className="bg-blue-700 text-white text-xs font-bold uppercase tracking-wide px-2 py-0.5 w-fit">
                    {category}
                </span>
                <h3 className="text-gray-950 font-bold text-sm leading-snug group-hover:text-blue-700 transition-colors duration-200 line-clamp-2">
                    {title}
                </h3>
                <span className="text-gray-400 text-xs">{timeAgo}</span>

            </div>
            
        </Link>
        <div className="h-px bg-gray-200 w-full my-1" />
        </>
    );
};

export default NewsListItem;
