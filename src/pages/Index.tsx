import Layout from "@/components/layout/Layout";
import HeroSection from "@/components/home/HeroSection";
import RoomSolutions from "@/components/home/RoomSolutions";
import ServicesSection from "@/components/home/ServicesSection";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import BusinessEnquiry from "@/components/home/BusinessEnquiry";
import Testimonials from "@/components/home/Testimonials";
import SeasonalBanner from "@/components/home/SeasonalBanner";
import ContactPreview from "@/components/home/ContactPreview";

const Index = () => {
  return (
    <Layout>
      <HeroSection />
      <RoomSolutions />
      <ServicesSection />
      <WhyChooseUs />
      <FeaturedProducts />
      <BusinessEnquiry />
      <Testimonials />
      <SeasonalBanner />
      <ContactPreview />
    </Layout>
  );
};

export default Index;
