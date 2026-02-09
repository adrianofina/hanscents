"use client";

import Image from "next/image";
import { useMemo } from "react";
import type { Product } from "@/lib/types/product";
import { ChevronLeft, ChevronRight, MenuIcon, SearchIcon, XIcon } from "@/components/ui/icons";

interface Props {
  product: Product;
}

export function ProductDetailClient({ product }: Props) {
  const priceFormatted = useMemo(
    () => `TSh ${product.price.toLocaleString("en-TZ")}`,
    [product.price],
  );

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)]">
      {/* FLOATING TOP BAR */}
      <div className="sticky top-0 z-50 bg-[color-mix(in_srgb,var(--bg-secondary)_80%,transparent)] backdrop-blur-lg border-b border-[var(--border)]">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button className="p-2 hover:bg-[color-mix(in_srgb,var(--accent-secondary)_20%,transparent)] rounded-lg">
              <MenuIcon className="w-5 h-5" />
            </button>
            <button className="p-2 hover:bg-[color-mix(in_srgb,var(--accent-secondary)_20%,transparent)] rounded-lg">
              <SearchIcon className="w-5 h-5" />
            </button>
          </div>

          <h1 className="text-lg md:text-xl font-serif text-[var(--text-primary)] text-center truncate max-w-xs md:max-w-md">
            {product.name.toUpperCase()}
          </h1>

          <button className="p-2 hover:bg-[color-mix(in_srgb,var(--accent-secondary)_20%,transparent)] rounded-lg">
            <XIcon className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* MAIN CONTENT - 25% / 75% */}
      <div className="container mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-4 gap-8 product-layout">
        {/* LEFT COLUMN - 25% */}
        <div className="lg:col-span-1 space-y-8">
          {/* MAGIC RING */}
          <div className="flex justify-center">
            <div className="relative w-64 h-64 magic-ring">
              <div className="absolute inset-0 rounded-full overflow-hidden border-4 border-[color-mix(in_srgb,var(--accent)_30%,transparent)] ring-glow">
                <Image
                  src={product.images.artistic}
                  alt={product.name}
                  fill
                  className="object-cover"
                  quality={100}
                  sizes="256px"
                  unoptimized={process.env.NODE_ENV === "development"}
                />
              </div>
              <div className="absolute -inset-4 rounded-full border-2 border-[var(--accent)] animate-spin-slow will-change-transform" />
            </div>
          </div>

          {/* SCENT NOTES */}
          <div className="space-y-4">
            <h3 className="text-sm uppercase tracking-[0.3em] text-[var(--accent)]">
              Scent Notes
            </h3>

            <div className="space-y-3 text-sm">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[var(--text-secondary)] mb-1">
                  Top Notes
                </p>
                <div className="space-y-1.5">
                  {product.topNotes.map((note) => (
                    <div key={note} className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-[var(--accent)]" />
                      <span>{note}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[var(--text-secondary)] mb-1">
                  Heart Notes
                </p>
                <div className="space-y-1.5">
                  {product.middleNotes.map((note) => (
                    <div key={note} className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-[var(--accent-secondary)]" />
                      <span>{note}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[var(--text-secondary)] mb-1">
                  Base Notes
                </p>
                <div className="space-y-1.5">
                  {product.baseNotes.map((note) => (
                    <div key={note} className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-[var(--accent-secondary)]" />
                      <span>{note}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* PRICE & CART */}
          <div className="space-y-4">
            <div className="text-3xl font-serif text-[var(--accent)]">{priceFormatted}</div>
            <button className="w-full py-4 bg-[var(--accent)] text-[var(--bg-primary)] rounded-full hover:bg-[color-mix(in_srgb,var(--accent)_90%,black_10%)] transition-all duration-300 font-medium shadow-md hover:shadow-lg will-change-transform">
              Add to Cart
            </button>
          </div>
        </div>

        {/* RIGHT COLUMN - 75% */}
        <div className="lg:col-span-3">
          <div className="relative aspect-[4/5] max-w-3xl mx-auto rounded-3xl overflow-hidden bg-gradient-to-br from-[color-mix(in_srgb,var(--accent-secondary)_10%,transparent)] to-transparent">
            <Image
              src={product.images.bottle}
              alt={product.name}
              fill
              className="object-contain p-12"
              quality={100}
              priority
              loading="eager"
              sizes="(max-width: 1024px) 100vw, 75vw"
              unoptimized={process.env.NODE_ENV === "development"}
            />

            {/* NAVIGATION ARROWS (static for now) */}
            <button className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-[var(--bg-secondary)]/80 backdrop-blur-sm rounded-full shadow-lg hover:scale-110 transition-transform will-change-transform">
              <ChevronLeft className="w-6 h-6 text-[var(--text-primary)]" />
            </button>
            <button className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-[var(--bg-secondary)]/80 backdrop-blur-sm rounded-full shadow-lg hover:scale-110 transition-transform will-change-transform">
              <ChevronRight className="w-6 h-6 text-[var(--text-primary)]" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

