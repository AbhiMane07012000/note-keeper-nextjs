import Navbar from "@/components/layouts/Navbar";
import Features from "@/components/sections/Features";
import Footer from "@/components/layouts/Footer";
import HeroSection from "@/components/sections/HeroSection";
import PastelSelection from "@/components/sections/PastelSelection";

const Homepage = () => {
  return (
    <>
    <Navbar />
    <main>
        <HeroSection />
        <PastelSelection />
        <Features />

    </main>
    <Footer />
    </>
  )
}

export default Homepage
