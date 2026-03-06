"use client";

import { useRouter } from "next/navigation";
import { ChevronRight } from "lucide-react";

interface SectionHeadingProps {
    title: string;
    viewAllHref?: string;
    viewAllText?: string;
    showViewAll?: boolean;
}

export default function SectionHeading({
    title,
    viewAllHref = "/",
    viewAllText = "VIEW ALL",
    showViewAll = true,
}: SectionHeadingProps) {
    const router = useRouter();

    return (
        <div className="relative w-full">
            {/* Continuous blue accent that joins with the bottom divider */}
            <div className="absolute left-0 top-0 h-full w-1 bg-blue-700" />

            <div className="flex items-center justify-between py-2 pl-6">
                {/* Left: title */}
                <div className="flex items-center">
                    <h2 className="text-xl font-black tracking-wide text-[#111111] uppercase">
                        {title}
                    </h2>
                </div>

                {/* Right: View All */}
                {showViewAll && (
                    <button
                        onClick={() => router.push(viewAllHref)}
                        className="flex items-center gap-1 text-[13px] font-bold tracking-wider text-[#2563eb] uppercase hover:text-[#1e40af] transition-colors duration-150 cursor-pointer"
                    >
                        {viewAllText}
                        <ChevronRight size={14} strokeWidth={2.5} />
                    </button>
                )}
            </div>

            {/* Divider */}
            <div className="w-full h-1 bg-[#e5e7eb]" />
        </div>
    );
}

