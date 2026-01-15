import Layout from "@/components/layout/Layout";
import HeroSection from "@/components/home/HeroSection";
import StorySection from "@/components/home/StorySection";
import AudienceCards from "@/components/home/AudienceCards";
import CTASection from "@/components/home/CTASection";

const Index = () => {
  return (
    <Layout>
      <HeroSection />
      <StorySection />
      <AudienceCards />
      <CTASection />
    </Layout>
  );
};

export default Index;
