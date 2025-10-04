import Gallery from "@/components/Gallery/Gallery";
import HeroSection from "@/components/Hero/HeroSection";
import Roadmap from "@/components/Roadmap/Roadmap";
import Squad from "@/components/Squad/Squad";
import RecentShows from "@/components/RecentShows/RecentShows";
import JoinUs from "@/components/JoinUs/JoinUs";


export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between gap-10">
      <HeroSection />
      <Gallery/>
      <Roadmap/>
      <Squad />
      <RecentShows />
      <JoinUs/>
    </main>
  );
}
