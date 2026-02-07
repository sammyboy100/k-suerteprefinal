import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { CountdownSection } from "@/components/CountdownSection";
import { ArtistSpotlight } from "@/components/ArtistSpotlight";
import { MembershipSection } from "@/components/MembershipSection";
import { WinnersSection } from "@/components/WinnersSection";
import { NewsSection } from "@/components/NewsSection";
import { FAQSection } from "@/components/FAQSection";
import { Footer } from "@/components/Footer";
import { FloatingElements } from "@/components/FloatingElements";

const Index = () => {
  return (
    <div className="min-h-screen bg-background relative">
      <FloatingElements />
      <Navbar />
      <HeroSection />
      <CountdownSection />
      <ArtistSpotlight />
      <MembershipSection />
      <WinnersSection />
      <NewsSection />
      <FAQSection />
      <Footer />
    </div>
  );
};

export default Index;
