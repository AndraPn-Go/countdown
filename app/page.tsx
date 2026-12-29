import { CountdownProvider } from "@/components/countdown-context";
import Navbar from "@/components/Navbar";
import HeroCountdown from "@/components/HeroCountdown";
import YearProgressSection from "@/components/YearProgressSection";
import ZoneSection from "@/components/ZoneSection";
import AboutSection from "@/components/AboutSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <CountdownProvider>
      <div className="neon-stage flex min-h-screen flex-1 flex-col">
        <Navbar />
        <main className="flex-1">
          <HeroCountdown />
          <YearProgressSection />
          <ZoneSection />
          <AboutSection />
        </main>
        <Footer />
      </div>
    </CountdownProvider>
  );
}
