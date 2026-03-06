import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface TitleProps {
  title: string;
  icon?: React.ReactNode;
  viewAllHref?: string;
  viewAllLabel?: string;
}

const Title: React.FC<TitleProps> = ({
  title,
  icon,
  viewAllHref,
  viewAllLabel = "VIEW ALL",
}) => {
  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          {icon && (
            <span className="flex items-center text-blue-700 text-lg">
              {icon}
            </span>
          )}
          <h2 className="text-xl font-black uppercase tracking-wide text-gray-950 m-0">
            {title}
          </h2>
        </div>

        {viewAllHref && (
          <Link
            href={viewAllHref}
            className="text-xs font-bold uppercase tracking-wide text-blue-700 hover:opacity-70 transition-opacity duration-200 no-underline flex items-center gap-1"
          >
            {viewAllLabel}
            <ChevronRight size={16} className="inline-block align-middle" />
          </Link>
        )}
      </div>

      <div className="h-1 w-full bg-blue-700" />
    </div>
  );
};

export default Title;