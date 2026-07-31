import Hero from "@/components/home/Hero";
import TrustBar from "@/components/home/TrustBar";
import Categories from "@/components/home/Categories";
import FeaturedProducts from "@/features/products/components/FeaturedProducts";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import FarmToBottle from "@/components/home/FarmToBottle";

const Home = () => {
  return (
    <>
      <Hero />
      <TrustBar />
      <Categories />
      <FeaturedProducts />
      <WhyChooseUs />
      <FarmToBottle />
    </>
  );
};

export default Home;