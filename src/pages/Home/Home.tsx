import Hero from "@/components/home/Hero";
import Marquee from "@/components/home/Marquee";
import TrustBar from "@/components/home/TrustBar";
import Categories from "@/components/home/Categories";
import FeaturedProducts from "@/features/products/components/FeaturedProducts";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import FarmToBottle from "@/components/home/FarmToBottle";
import AnimatedSection from "@/components/common/AnimatedSection";
import { useSeo } from "@/hooks/useSeo";

const Home = () => {
  useSeo({
    title:
      "Aruvi Organics | Pure Cow Ghee, Wood-Pressed Oils & Whole Pepper",
    description:
      "Aruvi Organics: pure cow ghee made fresh in small batches, wood-pressed coconut oil, groundnut oil and whole black pepper. Order easily on WhatsApp.",
    path: "/",
  });

  return (
    <>
      <Hero />
      <Marquee />
      <AnimatedSection>
        <TrustBar />
      </AnimatedSection>
      <Categories />
      <AnimatedSection>
        <FeaturedProducts />
      </AnimatedSection>
      <WhyChooseUs />
      <FarmToBottle />
    </>
  );
};

export default Home;
