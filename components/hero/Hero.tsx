import { HeroBackground } from "@/components/hero/HeroBackground";
import { HeroContent } from "@/components/hero/HeroContent";
import { HeroWorkflow } from "@/components/hero/HeroWorkflow";
import { Container } from "@/components/ui/Container";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden border-b border-white/10 bg-[radial-gradient(circle_at_top_left,_rgba(24,220,164,0.16),_transparent_40%),_linear-gradient(180deg,_rgba(255,255,255,0.02),_transparent)]">
      <HeroBackground />
      <Container className="relative py-24 sm:py-28 lg:py-32">
        <div className="grid gap-12 lg:grid-cols-[1.08fr_0.92fr] lg:items-center">
          <HeroContent />
          <HeroWorkflow />
        </div>
      </Container>
    </section>
  );
}
