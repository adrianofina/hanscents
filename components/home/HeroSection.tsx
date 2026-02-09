// FIXED HeroSection - Secondary circle on RIGHT
'use client';

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, Sparkles } from "../ui/icons";

export function HeroSection() {
  const [secondaryState, setSecondaryState] = useState<"preview" | "story" | "notes">("preview");
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const handlePrimaryTap = () => {
    if (secondaryState === "preview") {
      setSecondaryState("story");
    } else if (secondaryState === "story") {
      setSecondaryState("notes");
    } else {
      setSecondaryState("preview");
    }
  };

  const handleSecondaryTap = () => {
    // Cycle through states: story → notes → preview
    if (secondaryState === "story") {
      setSecondaryState("notes");
    } else if (secondaryState === "notes") {
      setSecondaryState("preview");
    } else {
      setSecondaryState("story");
    }
  };

  return (
    <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden px-4">
      <div className="relative z-10 container mx-auto">
        <div className="grid gap-10 md:gap-16 md:grid-cols-2 items-center">
          
          {/* LEFT: INTERSECTING CIRCLES */}
          <div className="relative flex items-center justify-center md:justify-start">
            
            {/* PRIMARY CIRCLE (LEFT) */}
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, type: "spring", stiffness: 200 }}
              className={`relative rounded-full cursor-pointer ${
                isMobile ? "w-52 h-52" : "w-[280px] h-[280px]"
              }`}
              onClick={handlePrimaryTap}
            >
              {/* RING EFFECTS LAYERS */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#2C4A4E] to-[#3A5F64]" />
              
              {/* HOVER: RING TRANSFORMATION */}
              <motion.div
                className="absolute inset-0 rounded-full"
                animate={{
                  borderWidth: ["0px", "3px", "0px"],
                  borderColor: "#C9A961",
                }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              
              {/* PRODUCT IMAGE */}
              <div className="absolute inset-4 rounded-full overflow-hidden">
                <Image
                  src="/perfumes/musamam-white/01-bottle.webp"
                  alt="Featured Perfume"
                  fill
                  quality={100}
                  className="object-contain"
                />
              </div>
              
              {/* CENTER SPARKLE */}
              <div className="absolute inset-0 flex items-center justify-center">
                <Sparkles className="w-10 h-10 text-[#C9A961]/70" />
              </div>
            </motion.div>

            {/* SECONDARY CIRCLE (RIGHT) - INTERSECTS 24px */}
            <AnimatePresence>
              {secondaryState !== "preview" && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, x: -20 }}
                  animate={{ opacity: 1, scale: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.9, x: -20 }}
                  className={`absolute rounded-full cursor-pointer ${
                    isMobile 
                      ? "w-44 h-44 -top-16 -right-16" 
                      : "w-64 h-64 -right-6 -top-6 md:-right-10 md:-top-10"
                  }`}
                  style={{ marginRight: isMobile ? "0" : "-24px" }}
                  onClick={handleSecondaryTap}
                >
                  {/* MULTIPLE RING LAYERS */}
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#F8F6F3] to-[#F0E6D8]" />
                  <div className="absolute inset-1 rounded-full border border-[#C9A961]/30" />
                  <div className="absolute inset-3 rounded-full border border-[#C9A961]/20" />
                  
                  {/* CONTENT */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
                    {secondaryState === "story" ? (
                      <>
                        <p className="text-xs uppercase tracking-[0.22em] text-[#C9A961] mb-2">
                          The Story
                        </p>
                        <p className="text-sm font-serif text-[#2C4A4E] mb-1">
                          Arabian Nights
                        </p>
                        <p className="text-xs text-[#4A767B]">
                          Discover the journey behind our most beloved scents.
                        </p>
                      </>
                    ) : (
                      <>
                        <p className="text-xs uppercase tracking-[0.22em] text-[#C9A961] mb-2">
                          Scent Notes
                        </p>
                        <p className="text-sm font-serif text-[#2C4A4E] mb-1">
                          Top: Bergamot, Orange
                        </p>
                        <p className="text-xs text-[#4A767B]">
                          Base: Musk, Amber
                        </p>
                      </>
                    )}
                    <p className="text-[10px] text-[#C9A961] mt-2">Tap to cycle</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* RIGHT: TEXT CONTENT */}
          <div className="space-y-6 text-left md:text-left">
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-serif text-[#2C4A4E]">
              Where scent becomes memory,
              <br />
              and memory becomes art.
            </h1>
            <p className="text-base md:text-lg text-[#4A767B] max-w-xl">
              Curated Middle Eastern fragrances that turn fleeting moments into lingering
              stories on skin, air and fabric.
            </p>
            <div className="space-y-3">
              <p className="text-sm uppercase tracking-[0.22em] text-[#C9A961]">
                The Story
              </p>
              <p className="text-sm text-[#4A767B]">
                Discover the journey &mdash; tap the circle to reveal the tale behind Hanscents.
              </p>
              <button
                type="button"
                onClick={handlePrimaryTap}
                className="inline-flex items-center gap-2 text-sm font-medium text-[#2C4A4E]"
              >
                Tap to explore
                <ChevronRight className="w-4 h-4 text-[#C9A961]" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}