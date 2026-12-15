import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { AboutSection } from "@/components/sections/AboutSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { ImageGallery } from "@/components/sections/ImageGallery";
import { SocialCTA } from "@/components/sections/SocialCTA";
import { TopicTicker } from "@/components/sections/TopicTicker";
import { TopicsSection } from "@/components/sections/TopicsSection";

export default function Home() {
  return (
    <>
      <a
        href="#konten-utama"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-30 focus:inline-flex focus:min-h-11 focus:items-center focus:rounded-full focus:bg-warm-cream focus:px-4 focus:font-bold focus:text-forest-green"
      >
        Lewati ke konten utama
      </a>
      <Navbar />
      <main id="konten-utama" tabIndex={-1}>
        <HeroSection />
        <TopicTicker />
        <AboutSection />
        <ImageGallery />
        <TopicsSection />
        <SocialCTA />
      </main>
      <Footer />
    </>
  );
}
