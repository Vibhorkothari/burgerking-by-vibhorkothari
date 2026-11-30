import LoadingScreen from "@/components/LoadingScreen";
import CustomCursor from "@/components/CustomCursor";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import CheesyBurger from "@/components/CheesyBurger";
import Ingredients from "@/components/Ingredients";
import Takeaway from "@/components/Takeaway";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="relative w-full h-full">
      <LoadingScreen />
      <CustomCursor />
      <Navbar />
      <Hero />
      <About />
      <Experience />
      <CheesyBurger />
      <Ingredients />
      <Takeaway />
      <CTASection />
      <Footer />
    </div>
  );
}
