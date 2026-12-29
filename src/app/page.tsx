import Navbar from "@/components/layouts/Navbar";
import Features from "@/components/sections/Features";
import Footer from "@/components/layouts/Footer";
import HeroSection from "@/components/sections/HeroSection";
import PastelSelection from "@/components/sections/PastelSelection";

const Homepage = () => {
  return (
     <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex flex-1 flex-col">
        <HeroSection />
        <PastelSelection />
        <Features />
      </main>

      <Footer />
    </div>
  )
}

export default Homepage
