// components/home/ScentFamiliesSection.tsx - REDESIGNED AS CIRCLES
'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { products } from '@/lib/data/products';
import { ChevronLeft, ChevronRight } from '../ui/icons';

// ONLY 4 FAMILIES
const families = [
  {
    id: 'oud',
    name: 'Oud',
    description: 'Rich, woody, mystical',
    color: 'from-[#2C4A4E] to-[#3A5F64]', // Deep teal gradient
  },
  {
    id: 'floral',
    name: 'Floral',
    description: 'Romantic, delicate, blooming',
    color: 'from-[#D4A5A5] to-[#E8C4C4]', // Soft pink gradient
  },
  {
    id: 'citrus',
    name: 'Citrus',
    description: 'Bright, fresh, energetic',
    color: 'from-[#F4D03F] to-[#F7DC6F]', // Citrus yellow gradient
  },
  {
    id: 'vanilla',
    name: 'Vanilla',
    description: 'Warm, sweet, comforting',
    color: 'from-[#F0D9B5] to-[#F5E6D3]', // Creamy vanilla gradient
  },
];

export function ScentFamiliesSection() {
  const [activeFamily, setActiveFamily] = useState<string | null>(null);
  const [imageIndices, setImageIndices] = useState<Record<string, number>>({});
  const [hoveredFamily, setHoveredFamily] = useState<string | null>(null);
  const intervalRefs = useRef<Record<string, NodeJS.Timeout>>({});

  // Initialize image indices
  useEffect(() => {
    const initialIndices: Record<string, number> = {};
    families.forEach(family => {
      initialIndices[family.id] = 0;
    });
    setImageIndices(initialIndices);
  }, []);

  // Start rotation on hover
  const startRotation = (familyId: string) => {
    setHoveredFamily(familyId);
    
    if (intervalRefs.current[familyId]) {
      clearInterval(intervalRefs.current[familyId]);
    }

    intervalRefs.current[familyId] = setInterval(() => {
      setImageIndices(prev => ({
        ...prev,
        [familyId]: (prev[familyId] + 1) % 3
      }));
    }, 3000); // Rotate every 3 seconds when hovered
  };

 // FIXED: Stop rotation function
const stopRotation = (familyId: string) => {
  setHoveredFamily(null);
  if (intervalRefs.current[familyId]) {
    clearInterval(intervalRefs.current[familyId]);
    delete intervalRefs.current[familyId]; // Use delete instead of undefined
  }
};

  // Get products for a family (limited to 3 for rotation)
  const getFamilyImages = (familyId: string) => {
    const familyProducts = products.filter(p => p.family === familyId);
    return familyProducts.slice(0, 3).map(p => p.images.artistic);
  };

  return (
    <section className="py-20 bg-[var(--bg-primary)]">
      <div className="container mx-auto px-4">
        {/* HEADER */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif text-[var(--text-primary)] mb-4">
            Scent Families
          </h2>
          <p className="text-lg text-[var(--text-secondary)] max-w-2xl mx-auto">
            Four worlds, infinite stories. Hover to explore each family's essence.
          </p>
        </div>

        {/* FAMILY CIRCLES GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {families.map((family, index) => {
            const images = getFamilyImages(family.id);
            const currentImageIndex = imageIndices[family.id] || 0;
            const currentImage = images[currentImageIndex];
            const isHovered = hoveredFamily === family.id;

            return (
              <motion.div
                key={family.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className="flex flex-col items-center"
              >
                {/* CIRCLE CONTAINER */}
                <div
                  className="relative cursor-pointer"
                  onMouseEnter={() => startRotation(family.id)}
                  onMouseLeave={() => stopRotation(family.id)}
                  onClick={() => setActiveFamily(family.id)}
                >
                  {/* OUTER CIRCLE */}
                  <div className={`relative w-48 h-48 md:w-56 md:h-56 rounded-full bg-gradient-to-br ${family.color} shadow-xl`}>
                    
                    {/* ROTATING IMAGE INSIDE */}
                    {images.length > 0 && (
                      <div className="absolute inset-4 rounded-full overflow-hidden">
                        <AnimatePresence mode="wait">
                          <motion.div
                            key={currentImageIndex}
                            initial={{ opacity: 0, scale: 1.1 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            transition={{ duration: 0.5 }}
                            className="absolute inset-0"
                          >
                            <Image
                              src={currentImage}
                              alt={`${family.name} perfume`}
                              fill
                              quality={100}
                              className="object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                          </motion.div>
                        </AnimatePresence>
                      </div>
                    )}

                    {/* PULSING RING EFFECT */}
                    <motion.div
                      className="absolute inset-0 rounded-full border-2 border-[var(--accent)]/30"
                      animate={isHovered ? {
                        scale: [1, 1.05, 1],
                        opacity: [0.3, 0.6, 0.3],
                      } : {}}
                      transition={isHovered ? {
                        duration: 2,
                        repeat: Infinity,
                      } : {}}
                    />

                    {/* GOLD TEXT OVERLAY */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center">
                        <div className="text-xs uppercase tracking-[0.3em] text-[var(--accent)] mb-1">
                          Family
                        </div>
                        <h3 className="text-2xl font-serif text-white drop-shadow-lg">
                          {family.name}
                        </h3>
                      </div>
                    </div>

                    {/* ROTATION INDICATOR */}
                    {isHovered && images.length > 1 && (
                      <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
                        {images.map((_, idx) => (
                          <div
                            key={idx}
                            className={`w-1 h-1 rounded-full ${
                              idx === currentImageIndex 
                                ? 'bg-[var(--accent)]' 
                                : 'bg-white/50'
                            }`}
                          />
                        ))}
                      </div>
                    )}
                  </div>

                  {/* FLOATING GLOW ON HOVER */}
                  {isHovered && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute -inset-6 rounded-full bg-gradient-to-r from-[var(--accent)]/10 to-transparent -z-10 blur-xl"
                    />
                  )}
                </div>

                {/* FAMILY INFO */}
                <div className="mt-6 text-center">
                  <p className="text-sm text-[var(--text-secondary)] mb-1">
                    {family.description}
                  </p>
                  <p className="text-xs text-[var(--accent)]">
                    {products.filter(p => p.family === family.id).length} perfumes
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="text-center mt-16">
          <button className="px-8 py-3 border border-[var(--text-primary)] text-[var(--text-primary)] rounded-full hover:bg-[var(--text-primary)]/10 transition-all">
            Explore All Families
          </button>
        </div>
      </div>

      {/* FAMILY MODAL */}
      <FamilyModal activeFamily={activeFamily} onClose={() => setActiveFamily(null)} />
    </section>
  );
}

// FAMILY MODAL COMPONENT
function FamilyModal({
  activeFamily,
  onClose,
}: {
  activeFamily: string | null;
  onClose: () => void;
}) {
  const family = families.find((f) => f.id === activeFamily);
  const familyProducts = family
    ? products.filter((p) => p.family === family.id)
    : [];

  const [currentSlide, setCurrentSlide] = useState(0);
  const slides = Math.ceil(familyProducts.length / 6); // 6 products per slide

  if (!family) return null;

  return (
    <AnimatePresence>
      {family && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-lg flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="relative w-full max-w-6xl max-h-[90vh] bg-[var(--bg-primary)] rounded-3xl border border-[var(--border)] shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* CLOSE BUTTON */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[var(--bg-secondary)] border border-[var(--border)] flex items-center justify-center z-20 hover:scale-110 transition-transform"
            >
              <span className="text-lg">✕</span>
            </button>

            {/* HEADER */}
            <div className="p-8 border-b border-[var(--border)]">
              <div className="flex items-center gap-4 mb-4">
                <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${family.color}`} />
                <div>
                  <h3 className="text-3xl font-serif text-[var(--text-primary)]">
                    {family.name} Family
                  </h3>
                  <p className="text-sm text-[var(--text-secondary)]">
                    {family.description} • {familyProducts.length} perfumes
                  </p>
                </div>
              </div>
            </div>

            {/* PRODUCT GRID */}
            <div className="p-6 overflow-y-auto max-h-[60vh]">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {familyProducts.slice(currentSlide * 6, (currentSlide + 1) * 6).map((product) => (
                  <div
                    key={product.id}
                    className="group cursor-pointer rounded-2xl border border-[var(--border)] p-4 hover:border-[var(--accent)]/50 transition-all"
                  >
                    <div className="flex gap-4">
                      {/* PRODUCT IMAGE */}
                      <div className="relative w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
                        <Image
                          src={product.images.bottle}
                          alt={product.name}
                          fill
                          quality={100}
                          className="object-contain p-2"
                        />
                      </div>
                      
                      {/* PRODUCT INFO */}
                      <div className="flex-1">
                        <p className="text-xs uppercase tracking-[0.15em] text-[var(--text-secondary)]">
                          {product.brand}
                        </p>
                        <h4 className="text-lg font-serif text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                          {product.name}
                        </h4>
                        <p className="text-sm text-[var(--accent)] mt-1">
                          TSh {product.price.toLocaleString()}
                        </p>
                        
                        {/* QUICK NOTES */}
                        <div className="flex flex-wrap gap-1 mt-2">
                          {product.topNotes.slice(0, 2).map((note, i) => (
                            <span
                              key={i}
                              className="px-2 py-1 text-xs bg-[var(--accent-secondary)]/20 rounded-full"
                            >
                              {note}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* PAGINATION */}
              {slides > 1 && (
                <div className="flex items-center justify-center gap-4 mt-8">
                  <button
                    onClick={() => setCurrentSlide(prev => Math.max(0, prev - 1))}
                    disabled={currentSlide === 0}
                    className="w-10 h-10 rounded-full border border-[var(--border)] flex items-center justify-center disabled:opacity-30"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  
                  <div className="flex gap-2">
                    {Array.from({ length: slides }).map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => setCurrentSlide(idx)}
                        className={`w-2 h-2 rounded-full transition-all ${
                          idx === currentSlide 
                            ? 'w-6 bg-[var(--accent)]' 
                            : 'bg-[var(--border)]'
                        }`}
                      />
                    ))}
                  </div>
                  
                  <button
                    onClick={() => setCurrentSlide(prev => Math.min(slides - 1, prev + 1))}
                    disabled={currentSlide === slides - 1}
                    className="w-10 h-10 rounded-full border border-[var(--border)] flex items-center justify-center disabled:opacity-30"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              )}
            </div>

            {/* FOOTER CTA */}
            <div className="p-6 border-t border-[var(--border)] bg-gradient-to-t from-[var(--bg-primary)] to-transparent">
              <button className="w-full py-3 bg-[var(--text-primary)] text-[var(--bg-primary)] rounded-full font-medium">
                Shop All {family.name} Perfumes
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}