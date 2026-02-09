import { Suspense } from "react";
import { HeroSection } from "@/components/home/HeroSection";
import { ScentFamiliesSection } from "@/components/home/ScentFamiliesSection";
import { ProductCarouselSection } from "@/components/home/ProductCarouselSection";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[var(--bg-primary)] via-[color-mix(in_srgb,var(--accent-secondary)_10%,transparent)] to-[var(--bg-primary)]">
      <Suspense fallback={<div className="h-[60vh]" />}>
        <HeroSection />
      </Suspense>
      <ProductCarouselSection />
      <ScentFamiliesSection />
    </div>
  );
}
