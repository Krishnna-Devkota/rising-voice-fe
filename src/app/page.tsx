


import NewsListItem from "@/comopnents/cards/news-list-item";
// import AdBanner from "../comopnents/sections/ad-banner";
import NewsCard from "@/comopnents/cards/news-card";
import CategoryCard from "@/comopnents/cards/CategoryCard";
import { categoryCardData } from "@/comopnents/data/category-card-data";
import Title from "@/comopnents/global/title";
import { AdBanner } from "@/comopnents/sections/ad-banner";
// import NewsTabs from "@/comopnents/sections/news-tabs";
import NewsNavTabs from "@/comopnents/sections/news-tabs";
import SubscribeBanner from "@/comopnents/sections/subscribe-banner";
import HeroBanner from "@/comopnents/sections/hero-banner";




export default function Page() {
  return (
    <>
    <NewsNavTabs/>
      {/* <Title title="News"/>  */}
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
      <div className="w-full">

        <Title
          title="Categories"
          // icon={<YourIconComponent />} // Optionally add an icon here
          viewAllHref="/categories"
          viewAllLabel="View All Categories"
        />
      </div>
      <div className="flex flex-wrap gap-2 justify-center">
        {categoryCardData.map((item, idx) => (
          <CategoryCard
            key={item.label + idx}
            icon={item.icon}
            label={item.label}
          />
        ))}
      </div>

      {/* Ad Banner Section */}
      <div className="my-8">
        <AdBanner
          category="Promoted"
          title="Advertise With Us!"
          description="Reach thousands of readers with your message. Contact us for partnership opportunities."
          contactEmail="ads@voiceofnepal.com"
          variant="horizontal"
        />
      </div>
      <NewsCard
        image="/blog.jpg"
        imageAlt="News Image 1"
        category="Politics"
        timeAgo="2 hours ago"
        title="Latest Political Developments in Nepal"
        excerpt="Explore the latest political developments and their impact on Nepal's governance."
        href="/news/latest-political-developments"
      />

      {/* Example usage of NewsListItem */}
      <div className="max-w-xl  mt-8">
        <NewsListItem
          image="/blog.jpg"
          imageAlt="News Image 1"
          category="Politics"
          title="Latest Political Developments in Nepal"
          timeAgo="2 hours ago"
          href="/news/latest-political-developments"
        />
      </div>
      <div className=" w-[400px]">
         <SubscribeBanner 
            tagline="TRUTH. COURAGE. NEPAL."
            heading="Stay Informed. Stay Ahead."
            buttonText="SUBSCRIBE"
            buttonHref="/subscribe"
          />
      </div>

    </>
  );
}