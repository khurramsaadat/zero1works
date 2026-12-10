import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import WhyChooseUs from "@/components/WhyChooseUs";
import PortfolioCategories from "@/components/PortfolioCategories";
import PartnerScroll from "@/components/PartnerScroll";
import ContactUs from "@/components/ContactUs";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <WhyChooseUs />
      <PortfolioCategories />
      <PartnerScroll />
      <ContactUs />
      <Footer />
    </div>
  );
}
