import { Hero } from "@/app/components/Hero";
import { GameIntro } from "@/app/components/GameIntro";
import { Notice } from "@/app/components/Notice";

export default function App() {
  return (
    <div className="min-h-screen bg-black">
      <Hero />
      <GameIntro />
      <Notice />
    </div>
  );
}
