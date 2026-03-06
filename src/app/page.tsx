

import { TrendingUp } from "lucide-react";
import NewsListItem from "@/comopnents/cards/news-list-item";
// import AdBanner from "../comopnents/sections/ad-banner";
import NewsCard from "@/comopnents/cards/news-card";
import CategoryCard from "@/comopnents/cards/CategoryCard";
import { categoryCardData } from "@/comopnents/data/category-card-data";
import { newsCardData } from "@/comopnents/data/news-card-data";
import Title from "@/comopnents/global/title";
import { AdBanner } from "@/comopnents/sections/ad-banner";
// import NewsTabs from "@/comopnents/sections/news-tabs";
import NewsNavTabs from "@/comopnents/sections/news-tabs";
import SubscribeBanner from "@/comopnents/sections/subscribe-banner";
import HeroBanner from "@/comopnents/sections/hero-banner";
import { NewsSection } from "@/comopnents/sections/heading-wise-news";



export default function Page() {
  return (
    <>
      <NewsNavTabs />
      <HeroBanner
        imageUrl="/images/hero.jpg"
        tags={[
          { label: "Breaking", variant: "breaking", href: "/breaking" },
          { label: "National", href: "/national" },
        ]}
        title="Nepal Government Announces Major Infrastructure Development Plan"
        excerpt="The government unveiled a comprehensive plan to build new highways, bridges, and hydropower projects across the country."
        author="Priya Shrestha"
        timeAgo="2h ago"
        views="18.4K"
        href="/articles/infrastructure-plan"
        height="h-[520px]"
      />
      {/* Ad Banner Section */}
      <div>
        <AdBanner
          category="Promoted"
          title="Advertise With Us!"
          description="Reach thousands of readers with your message. Contact us for partnership opportunities."
          contactEmail="ads@voiceofnepal.com"
          variant="horizontal"
        />
      </div>
      <div className=" m-2 flex gap-2 justify-center overflow-x-scroll hide-scrollbar">
        {categoryCardData.map((item, idx) => (
          <CategoryCard
            key={item.label + idx}
            icon={item.icon}
            label={item.label}
          />
        ))}
      </div>
      <section className="flex gap-6 mx-4">
        <section className="w-2/3">
          <Title title="Latest News" viewAllHref="/news" />

          <div className="grid grid-cols-2 gap-6 my-8">
            {newsCardData.map((item, idx) => (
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
        <section className="w-1/3">
          {/* Trending Title */}

          <Title title="TRENDING" icon={<TrendingUp />} />
          <div className="flex flex-col gap-4 my-8">
            {Array.from({ length: 5 }).map((_, idx) => (
              <NewsListItem
                key={"trending-" + idx}
                image="/blog.jpg"
                imageAlt="News Image 1"
                category="Politics"
                title="Latest Political Developments in Nepal"
                timeAgo="2 hours ago"
                href="/news/latest-political-developments"
              />
            ))}
          </div>
          <div>
            <AdBanner
              // variant="vertical"
              category="Banking & Finance"
              title="Your Ad Here"
              description="Advertise with us"
              ctaText="Contact Us"
              ctaHref="/contact"
              icon={<span role="img" aria-label="bank" style={{ fontSize: 48 }}>🏦</span>}
            />
          </div>
          <div className="w-full py-6">
            <SubscribeBanner
              tagline="TRUTH. COURAGE. NEPAL."
              heading="Stay Informed. Stay Ahead."
              buttonText="SUBSCRIBE"
              buttonHref="/subscribe"
            />
          </div>

        </section>

      </section>
      <div>
        <AdBanner
          category="Promoted"
          title="Advertise With Us!"
          description="Reach thousands of readers with your message. Contact us for partnership opportunities."
          contactEmail="ads@voiceofnepal.com"
          variant="horizontal"
        />
      </div>
      <section className="px-4 flex flex-col gap-6 py-8">
        <NewsSection 
        category="NATIONAL"
        items={newsCardData.filter((i) => i.category.toUpperCase() === "NATIONAL")}
        viewAllHref="/national"
        columns={3}
        />
        <NewsSection 
        category="POLITICS"
        items={newsCardData.filter((i) => i.category.toUpperCase() === "POLITICS")}
        viewAllHref="/politics"
        columns={3}
        />
        <NewsSection 
        category="ECONOMY"
        items={newsCardData.filter((i) => i.category.toUpperCase() === "ECONOMY")}
        viewAllHref="/economy"
        columns={3}
        />
        <NewsSection 
        category="SPORTS"
        items={newsCardData.filter((i) => i.category.toUpperCase() === "SPORTS")}
        viewAllHref="/sports"
        columns={3}
        />
      </section>
      <div className="py-8">
        <AdBanner
          category="Promoted"
          title="Advertise With Us!"
          description="Reach thousands of readers with your message. Contact us for partnership opportunities."
          contactEmail="ads@voiceofnepal.com"
          variant="horizontal"
        />
      </div>
    </>
  );
}