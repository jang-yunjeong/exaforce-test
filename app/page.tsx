import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import LogoCarousel from "./components/LogoCarousel";
import Stats from "./components/Stats";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <LogoCarousel />
      <Stats />
      <Footer />
    </main>
  );
}
