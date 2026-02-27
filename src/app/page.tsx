import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import PlatformSection from '@/components/PlatformSection';
import ArchitectureSection from '@/components/ArchitectureSection';
import RoadmapSection from '@/components/RoadmapSection';
import RoadmapPlayer from '@/components/RoadmapPlayer';
import HardwareSection from '@/components/HardwareSection';
import PilotSection from '@/components/PilotSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <PlatformSection />
        <ArchitectureSection />
        <section id="roadmap-wrapper">
          <RoadmapSection />
          <div className="section-container -mt-8 pb-16">
            <RoadmapPlayer />
          </div>
        </section>
        <HardwareSection />
        <PilotSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
