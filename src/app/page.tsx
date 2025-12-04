import Hero from "@/components/home/Hero";
import FeaturedCollections from "@/components/home/FeaturedCollections";
import CustomizationBanner from "@/components/home/CustomizationBanner";
import BestSellers from "@/components/home/BestSellers";
import TrustIndicators from "@/components/home/TrustIndicators";
import AboutSnippet from "@/components/home/AboutSnippet";
import InstagramGallery from "@/components/home/InstagramGallery";
import Testimonials from "@/components/home/Testimonials";
import NewsletterSignup from "@/components/home/NewsletterSignup";

export default function Home() {
  return (
    <main>
      <Hero />
      <FeaturedCollections />
      <CustomizationBanner />
      <BestSellers />
      <TrustIndicators />
      <AboutSnippet />
      <InstagramGallery />
      <Testimonials />
      <NewsletterSignup />
    </main>
  );
}
