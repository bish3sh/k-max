import HeroSection from "@/components/home/HeroSection";
import ProofStrip from "@/components/home/ProofStrip";
import CategorySection from "@/components/home/CategorySection";
import CategoryItem from "@/components/home/CategoryItem";
import FeaturedItems from "@/components/home/FeaturedItems";
import FeaturedBodyItems from "@/components/home/FeaturedBodyItems";
import Testimonials from "@/components/home/Divider";
import BestsellerSection from "@/components/home/BestsellerSection";
import HeroAbout from "@/components/home/HeroAbout";
import TestimonialSection from "@/components/home/Testimonial";
import Divider from "@/components/home/Divider";
import FeaturedFaceItems from "@/components/home/FeaturedFaceItems";

export default function Home() {
  return (
    <>
      <main>
        <HeroSection />
        <HeroAbout />
        <CategoryItem />
        <BestsellerSection />
        {/* <ProofStrip /> */}
        {/* <CategorySection /> */}
        <FeaturedFaceItems />
        <FeaturedBodyItems />
        <FeaturedItems />
        <Divider />
        <TestimonialSection />
      </main>
    </>
  );
}
