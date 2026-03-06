"use client";
import { useRouter } from "next/navigation";

interface SubscribeBannerProps {
  tagline?: string;
  heading?: string;
  buttonText?: string;
  buttonHref?: string;
  onButtonClick?: () => void;
}

export default function SubscribeBanner({
  tagline = "TRUTH. COURAGE. NEPAL.",
  heading = "Stay Informed. Stay Ahead.",
  buttonText = "SUBSCRIBE",
  buttonHref = "/subscribe",
  onButtonClick,
}: SubscribeBannerProps) {
  const router = useRouter();

  const handleClick = () => {
    if (onButtonClick) {
      onButtonClick();
    } else {
      router.push(buttonHref);
    }
  };

  return (
    <div className="w-full bg-[#2563eb] flex flex-col items-center justify-center gap-4 py-10 px-6 text-center"> 
      <p className="text-white/80 text-xs font-bold tracking-[0.25em] uppercase">
        {tagline}
      </p>  
      <h2 className="text-white text-2xl font-bold tracking-tight leading-tight">
        {heading}
      </h2>  
      <button
        onClick={handleClick}
        className="mt-2 bg-white text-[#2563eb] text-xs font-extrabold uppercase px-10 py-3 cursor-pointer tracking-[0.1rem]"
      >
        {buttonText}
      </button>
    </div>
  );
}
