import Starfield from "@/components/Starfield";
import SideNav from "@/components/SideNav";
import AudioToggle from "@/components/AudioToggle";
import Hero from "@/components/Hero";
import JourneySection from "@/components/JourneySection";
import Research from "@/components/Research";
import ScienceJournal from "@/components/ScienceJournal";
import Olympiad from "@/components/Olympiad";
import Timeline from "@/components/Timeline";
import About from "@/components/About";
import AskHestia from "@/components/AskHestia";
import Footer from "@/components/Footer";
import { journey } from "@/lib/content";

// One continuous scientific expedition — no page changes, one universe.
export default function Home() {
  return (
    <main className="vignette relative">
      {/* Persistent cosmic backdrop */}
      <Starfield />

      {/* Global chrome */}
      <SideNav />
      <AudioToggle />
      <AskHestia />

      {/* The journey */}
      <Hero />

      {journey.map((stop, i) => (
        <JourneySection key={stop.id} stop={stop} index={i} />
      ))}

      <Research />
      <ScienceJournal />
      <Olympiad />
      <Timeline />
      <About />

      <Footer />
    </main>
  );
}
