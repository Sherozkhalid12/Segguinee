import HeroSlider from "@/components/home/HeroSlider";
import PresentationSection from "@/components/home/PresentationSection";
import CounterSection from "@/components/home/CounterSection";
import MissionSection from "@/components/home/MissionSection";
import FeatureCards from "@/components/home/FeatureCards";
import CommitmentsSection from "@/components/home/CommitmentsSection";
import ChartSection from "@/components/home/ChartSection";
import NewsSection from "@/components/home/NewsSection";
import GallerySection from "@/components/home/GallerySection";

export default function HomePage() {
  return (
    <>
      <HeroSlider />
      <PresentationSection />
      <CounterSection />
      <MissionSection />
      <FeatureCards />
      <CommitmentsSection />
      <ChartSection />
      <NewsSection />
      <GallerySection />
    </>
  );
}
