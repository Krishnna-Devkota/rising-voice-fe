import React from "react";
import Link from "next/link";

interface AdBannerProps {
    variant?: "vertical" | "horizontal";
    label?: string;
    category: string;
    title: string;
    description?: string;
    contactEmail?: string;
    ctaText?: string;
    ctaHref?: string;
    icon?: React.ReactNode;
}

export const AdBanner: React.FC<AdBannerProps> = ({
    variant = "vertical",
    label = "ADVERTISEMENT",
    category,
    title,
    description,
    contactEmail,
    ctaText = "CONTACT US",
    ctaHref = "/contact",
    icon,
}) => {
    const isVertical = variant === "vertical";

    return (
        <div className={`relative w-full flex flex-col items-center gap-2 bg-gray-100 p-2 ${isVertical ? "rounded-2xl border border-gray-200" : ""}`}>
            {/* Top label */}
            <span className="text-gray-400 text-xs uppercase tracking-widest">
                {label}
            </span>

            {/* Banner Box */}
            <div
                className={`relative overflow-hidden rounded-xl bg-[#2a2a2a] flex items-center justify-center mx-auto w-2/3
                ${isVertical ? "flex-col py-12 px-12 min-h-64" : "flex-row py-6 px-10 gap-6"}
                `}
            >
                {/* Content */}
                <div className={`relative z-10 flex flex-col items-center text-center ${isVertical ? "gap-3" : "gap-1"}`}>
                    {icon && (
                        <div className={`${isVertical ? "text-5xl mb-1" : "text-3xl"}`}>
                            {icon}
                        </div>
                    )}
                    <p className="text-gray-300 text-xs font-bold uppercase tracking-widest">
                        {category}
                    </p>
                    <h2 className={`text-white font-black leading-tight ${isVertical ? "text-md" : "text-md"}`}>
                        {title}
                    </h2>
                    {description && !contactEmail && (
                        <p className="text-gray-400 text-sm">{description}</p>
                    )}
                    {contactEmail && (
                        <p className="text-gray-400 text-xs">
                            Contact:{" "}
                            <a href={`mailto:${contactEmail}`} className="hover:text-white transition-colors">
                                {contactEmail}
                            </a>
                        </p>
                    )}
                </div>

                {/* CTA button — only for vertical */}
                {isVertical && (
                    <Link
                        href={ctaHref}
                        className="relative z-10 mt-3 bg-white text-black text-xs font-black uppercase tracking-widest px-6 py-3 rounded hover:bg-gray-100 transition-colors duration-200 no-underline"
                    >
                        {ctaText}
                    </Link>
                )}
            </div>

            {/* Bottom label */}
            <span className="text-gray-400 text-xs uppercase tracking-widest">
                {label === "SPONSORED" ? "ADVERTISEMENT" : label}
            </span>

        </div>
    );
};


