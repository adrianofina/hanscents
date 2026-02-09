'use client';

import { useRef, useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { products } from '@/lib/data/products';
import type { Product } from '@/lib/types/product';
import { ShoppingBag, HeartIcon } from '../ui/icons';
import Link from 'next/link';

export function ProductCarouselSection() {
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [isScrolling, setIsScrolling] = useState(false);
  const carouselRef = useRef<HTMLDivElement>(null);
  const scrollIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Get random products and duplicate for seamless loop
  const carouselProducts = [...products]
    .sort(() => Math.random() - 0.5)
    .slice(0, 8);
  
  const duplicatedProducts = [...carouselProducts, ...carouselProducts];

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => {
      window.removeEventListener('resize', checkMobile);
      stopAutoScroll();
    };
  }, []);

  // Auto-scroll functionality for desktop
  const startAutoScroll = useCallback(() => {
    if (isMobile || !carouselRef.current) return;
    
    stopAutoScroll();
    
    scrollIntervalRef.current = setInterval(() => {
      if (carouselRef.current && !isScrolling) {
        carouselRef.current.scrollBy({ left: 1, behavior: 'smooth' });
        
        // Reset to start for seamless loop
        if (carouselRef.current.scrollLeft >= carouselRef.current.scrollWidth / 2) {
          carouselRef.current.scrollLeft = 0;
        }
      }
    }, 30);
  }, [isMobile, isScrolling]);

  const stopAutoScroll = useCallback(() => {
    if (scrollIntervalRef.current) {
      clearInterval(scrollIntervalRef.current);
      scrollIntervalRef.current = null;
    }
  }, []);

  useEffect(() => {
    startAutoScroll();
    return () => stopAutoScroll();
  }, [startAutoScroll, stopAutoScroll]);

  const handleMouseEnterCard = (index: number) => {
    if (isMobile) return;
    stopAutoScroll();
    setHoveredIndex(index);
  };

  const handleMouseLeaveCard = () => {
    if (isMobile) return;
    startAutoScroll();
    setHoveredIndex(null);
  };

  const handleTouchStart = () => {
    setIsScrolling(true);
    stopAutoScroll();
  };

  const handleTouchEnd = () => {
    setIsScrolling(false);
    startAutoScroll();
  };

  return (
    <section className="py-20 bg-gradient-to-b from-[var(--bg-primary)] to-[var(--accent-secondary)]/5">
      <div className="container mx-auto px-4">
        {/* HEADER */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif text-[var(--text-primary)] mb-4">
            Featured Collection
          </h2>
          <p className="text-lg text-[var(--text-secondary)] max-w-2xl mx-auto">
            Gently overlapping treasures—hover to reveal their story
          </p>
        </div>

        {/* CAROUSEL CONTAINER */}
        <div className="relative">
          {/* CAROUSEL WRAPPER - Enhanced for overlapping effect */}
          <div 
            ref={carouselRef}
            className="flex gap-4 md:gap-0 overflow-x-auto scrollbar-hide"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            onMouseEnter={stopAutoScroll}
            onMouseLeave={startAutoScroll}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            {duplicatedProducts.map((product, index) => {
              const originalIndex = index % carouselProducts.length;
              const isOriginal = index < carouselProducts.length;
              
              return (
                <motion.div
                  key={`${product.id}-${index}`}
                  className={`
                    relative flex-shrink-0 transition-all duration-500 ease-out
                    ${isMobile 
                      ? 'w-[180px] mx-2' 
                      : 'w-[240px] hover:scale-105 hover:z-50'
                    }
                  `}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: originalIndex * 0.1, duration: 0.5 }}
                  onMouseEnter={() => handleMouseEnterCard(index)}
                  onMouseLeave={handleMouseLeaveCard}
                  onClick={() => setActiveProduct(product)}
                  whileHover={!isMobile ? { 
                    scale: 1.05,
                    transition: { 
                      type: "spring", 
                      stiffness: 400, 
                      damping: 25 
                    }
                  } : {}}
                >
                  {/* CARD CONTAINER with overlapping transform */}
                  <div 
                    className={`
                      relative rounded-2xl overflow-hidden border border-[var(--border)]/50
                      bg-gradient-to-b from-[var(--bg-secondary)] to-[var(--bg-secondary)]/80
                      shadow-lg backdrop-blur-sm h-full
                      transition-all duration-500 ease-out
                      ${!isMobile ? 'transform -translate-x-8 hover:translate-x-0' : ''}
                      ${hoveredIndex === index ? 'shadow-2xl border-[var(--accent)]/50' : ''}
                    `}
                    style={{
                      transform: !isMobile 
                        ? `translateX(-${16 * originalIndex}px) rotate(${(originalIndex - 3.5) * 1.5}deg)` 
                        : undefined,
                      zIndex: hoveredIndex === index ? 50 : carouselProducts.length - originalIndex,
                    }}
                  >
                    {/* PRODUCT IMAGE */}
                    <div className="relative aspect-[3/4]">
                      <Image
                        src={product.images.bottle}
                        alt={product.name}
                        fill
                        quality={100}
                        className="object-contain p-6 transition-transform duration-500 group-hover:scale-110"
                        sizes={isMobile ? "180px" : "240px"}
                      />
                      
                      {/* HOVER OVERLAY - Smooth fade in/out */}
                      <AnimatePresence>
                        {!isMobile && hoveredIndex === index && (
                          <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"
                          />
                        )}
                      </AnimatePresence>

                      {/* QUICK ACTIONS - Smooth slide in/out */}
                      {!isMobile && (
                        <AnimatePresence>
                          {hoveredIndex === index && (
                            <motion.div
                              initial={{ opacity: 0, y: 20, scale: 0.8 }}
                              animate={{ opacity: 1, y: 0, scale: 1 }}
                              exit={{ opacity: 0, y: 20, scale: 0.8 }}
                              transition={{ 
                                type: "spring", 
                                stiffness: 400, 
                                damping: 25 
                              }}
                              className="absolute top-4 right-4 flex flex-col gap-2"
                            >
                              <button 
                                className="w-8 h-8 rounded-full bg-[var(--bg-primary)]/90 backdrop-blur-sm flex items-center justify-center hover:scale-110 transition-transform duration-200"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  // Add to wishlist logic
                                }}
                              >
                                <HeartIcon className="w-4 h-4 text-[var(--text-primary)]" />
                              </button>
                              <button 
                                className="w-8 h-8 rounded-full bg-[var(--accent)] flex items-center justify-center hover:scale-110 transition-transform duration-200"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  // Add to cart logic
                                }}
                              >
                                <ShoppingBag className="w-4 h-4 text-[var(--bg-primary)]" />
                              </button>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      )}
                    </div>

                    {/* CARD CONTENT */}
                    <div className="p-4">
                      <div className="mb-3">
                        <p className="text-xs uppercase tracking-[0.15em] text-[var(--text-secondary)] truncate">
                          {product.brand}
                        </p>
                        <h3 className="text-sm font-serif text-[var(--text-primary)] truncate">
                          {product.name}
                        </h3>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-[var(--accent)]">
                          TSh {product.price.toLocaleString()}
                        </span>
                        
                        {/* SHOP BUTTON - Smooth fade in/out */}
                        <AnimatePresence mode="wait">
                          {(isMobile || hoveredIndex === index) && (
                            <motion.button
                              initial={{ opacity: 0, scale: 0.8 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={{ opacity: 0, scale: 0.8 }}
                              transition={{ duration: 0.2 }}
                              className={`flex items-center gap-1 font-medium ${
                                isMobile 
                                  ? 'text-xs text-[var(--accent)]' 
                                  : 'px-3 py-1.5 rounded-full bg-[var(--accent)] text-[var(--bg-primary)] text-xs'
                              }`}
                              onClick={(e) => {
                                if (!isMobile) {
                                  e.stopPropagation();
                                  setActiveProduct(product);
                                }
                              }}
                            >
                              {isMobile ? 'View' : 'Shop'}
                              {!isMobile && <ShoppingBag className="w-3 h-3" />}
                            </motion.button>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>
                  </div>

                  {/* GLOW EFFECT ON HOVER - Smooth appearance */}
                  {!isMobile && (
                    <AnimatePresence>
                      {hoveredIndex === index && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.8 }}
                          transition={{ duration: 0.3 }}
                          className="absolute -inset-2 rounded-2xl bg-gradient-to-r from-[var(--accent)]/20 via-[var(--accent)]/5 to-transparent -z-10 blur-xl"
                        />
                      )}
                    </AnimatePresence>
                  )}
                </motion.div>
              );
            })}
          </div>

          {/* SCROLL HINT - Subtle gradient overlay */}
          {!isMobile && (
            <div className="pointer-events-none absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-[var(--bg-primary)] to-transparent z-10" />
          )}
          {!isMobile && (
            <div className="pointer-events-none absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-[var(--bg-primary)] to-transparent z-10" />
          )}

          {/* SCROLL INDICATOR - Only on mobile */}
          {isMobile && (
            <div className="text-center mt-6">
              <p className="text-sm text-[var(--text-secondary)] animate-pulse">
                ← Swipe to discover more →
              </p>
            </div>
          )}

          {/* CTA with Link to collection page */}
          <div className="text-center mt-12">
            <Link 
              href="/collections" 
              className="inline-block px-8 py-3 bg-[var(--text-primary)] text-[var(--bg-primary)] rounded-full hover:bg-[var(--text-primary)]/90 transition-all duration-300 font-medium hover:scale-105"
            >
              View All Products
            </Link>
          </div>
        </div>
      </div>

      {/* PRODUCT MODAL */}
      <ProductModal 
        product={activeProduct} 
        onClose={() => setActiveProduct(null)} 
      />
    </section>
  );
}

// PRODUCT MODAL COMPONENT (25%/75% split) - With smoother transitions
function ProductModal({
  product,
  onClose,
}: {
  product: Product | null;
  onClose: () => void;
}) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [isClosing, setIsClosing] = useState(false);

  if (!product) return null;

  const images = [
    product.images.bottle,
    product.images.artistic,
    product.images.packaging,
    product.images.inBox,
    product.images.aura,
  ].filter(Boolean);

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      onClose();
      setIsClosing(false);
    }, 200);
  };

  const handleImageChange = (direction: 'next' | 'prev') => {
    setSelectedImage(current => {
      if (direction === 'next') {
        return (current + 1) % images.length;
      } else {
        return (current - 1 + images.length) % images.length;
      }
    });
  };

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-4"
          onClick={handleClose}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ 
              scale: 1, 
              opacity: 1, 
              y: 0,
              transition: { 
                type: "spring", 
                stiffness: 300, 
                damping: 25 
              }
            }}
            exit={{ 
              scale: 0.95, 
              opacity: 0, 
              y: 20,
              transition: { duration: 0.2 }
            }}
            className="relative w-full max-w-6xl max-h-[90vh] bg-[var(--bg-primary)] rounded-3xl border border-[var(--border)] shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* CLOSE BUTTON */}
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={handleClose}
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[var(--bg-secondary)] border border-[var(--border)] flex items-center justify-center z-20 transition-all duration-200"
            >
              <span className="text-lg">✕</span>
            </motion.button>

             {/* 25%/75% SPLIT LAYOUT */}
            <div className="grid grid-cols-1 lg:grid-cols-4 h-full">
              
              {/* LEFT 25% - Product Info */}
              <div className="lg:col-span-1 p-6 lg:border-r border-[var(--border)] space-y-6 overflow-y-auto">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-[var(--text-secondary)] mb-1">
                    {product.brand}
                  </p>
                  <h3 className="text-2xl font-serif text-[var(--text-primary)] mb-2">
                    {product.name}
                  </h3>
                  <p className="text-sm text-[var(--text-secondary)]">
                    {product.description}
                  </p>
                </div>

                {/* SCENT NOTES */}
                <div className="space-y-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.18em] text-[var(--accent)] mb-2">
                      Top Notes
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {product.topNotes.map((note, i) => (
                        <span
                          key={i}
                          className="px-3 py-1.5 bg-[var(--accent-secondary)]/30 rounded-full text-xs"
                        >
                          {note}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <p className="text-xs uppercase tracking-[0.18em] text-[var(--accent)] mb-2">
                      Heart Notes
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {product.middleNotes.map((note, i) => (
                        <span
                          key={i}
                          className="px-3 py-1.5 bg-[var(--accent-secondary)]/30 rounded-full text-xs"
                        >
                          {note}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <p className="text-xs uppercase tracking-[0.18em] text-[var(--accent)] mb-2">
                      Base Notes
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {product.baseNotes.map((note, i) => (
                        <span
                          key={i}
                          className="px-3 py-1.5 bg-[var(--accent-secondary)]/30 rounded-full text-xs"
                        >
                          {note}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* PRICE & ACTIONS */}
                <div className="space-y-4 pt-4">
                  <div className="text-2xl font-serif text-[var(--accent)]">
                    TSh {product.price.toLocaleString()}
                  </div>
                  
                  <div className="flex flex-col sm:flex-row gap-3">
                    <button className="flex-1 py-3 bg-[var(--text-primary)] text-[var(--bg-primary)] rounded-full text-sm font-medium hover:bg-[var(--text-primary)]/90 transition-colors">
                      Add to Cart
                    </button>
                    <button className="flex-1 sm:flex-none px-6 py-3 border border-[var(--accent)] text-[var(--accent)] rounded-full text-sm hover:bg-[var(--accent)]/10 transition-colors">
                      Add to Wishlist
                    </button>
                  </div>
                </div>
              </div>

              {/* RIGHT 75% - Image Gallery */}
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="lg:col-span-3 p-6"
              >
                <div className="relative h-full">
                  <div className="relative aspect-[4/5] lg:aspect-auto lg:h-full rounded-2xl overflow-hidden bg-gradient-to-br from-[var(--accent-secondary)]/10 to-transparent">
                    <motion.div
                      key={selectedImage}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <Image
                        src={images[selectedImage]}
                        alt={product.name}
                        fill
                        quality={100}
                        className="object-contain p-8"
                        sizes="(max-width: 1024px) 100vw, 75vw"
                      />
                    </motion.div>
                    
                    {/* IMAGE NAVIGATION */}
                    {images.length > 1 && (
                      <>
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => handleImageChange('prev')}
                          className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[var(--bg-secondary)]/90 border border-[var(--border)] flex items-center justify-center transition-all duration-200"
                        >
                          ←
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => handleImageChange('next')}
                          className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[var(--bg-secondary)]/90 border border-[var(--border)] flex items-center justify-center transition-all duration-200"
                        >
                          →
                        </motion.button>
                        
                        {/* IMAGE COUNTER */}
                        <div className="absolute top-4 right-4 bg-[var(--bg-secondary)]/90 backdrop-blur-sm px-3 py-1.5 rounded-full text-sm">
                          {selectedImage + 1} / {images.length}
                        </div>
                        
                        {/* THUMBNAILS */}
                        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                          {images.map((_, index) => (
                            <motion.button
                              key={index}
                              whileHover={{ scale: 1.2 }}
                              whileTap={{ scale: 0.9 }}
                              onClick={() => setSelectedImage(index)}
                              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                                index === selectedImage 
                                  ? 'w-6 bg-[var(--accent)]' 
                                  : 'bg-[var(--text-secondary)]/50 hover:bg-[var(--text-secondary)]'
                              }`}
                            />
                          ))}
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}