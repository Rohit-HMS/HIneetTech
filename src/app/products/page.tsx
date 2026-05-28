"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { products } from "@/data/products";
import { useTheme } from "@/components/layout/ThemeProvider";

export default function Products() {
  const { theme } = useTheme();
  return (
    <div className="pt-40 pb-20 w-full min-h-screen bg-transparent relative overflow-hidden">
      {/* Ambient */}
      <div className="ambient-orb w-full h-[50vh] bg-gradient-to-b from-[#FFFFFF]/35 to-transparent top-0 left-0 blur-0 opacity-45 rounded-none pointer-events-none" />

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl mb-24"
        >
          <span className="text-sm font-bold tracking-widest uppercase text-[#2563EB] mb-4 block">Our Products</span>
          <h1 className="text-[#FFFFFF] text-5xl md:text-[5.5rem] font-light tracking-wide leading-[1.1] mb-6 drop-shadow-sm">
            One Platform <span className="blue-gradient-text italic pr-4">Endless Possibilities.</span>
          </h1>
          <p className="text-2xl text-[#737373] font-medium leading-relaxed max-w-2xl">
            Innovative software solutions that simplify workflows, enhance productivity, and scale with your business.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((prod) => (
            <div
              key={prod.id}
              className="group flex flex-col w-full hover:-translate-y-2 transition-transform duration-200 cursor-pointer"
            >
              {/* Top Image Area */}
              <div className="h-[300px] md:h-[400px] w-full relative overflow-hidden bg-[#1A1A1A] flex flex-col items-center justify-center">
                <div className={`absolute inset-0 bg-gradient-to-br ${prod.accent} opacity-20 group-hover:opacity-40 transition-opacity duration-250 z-10 pointer-events-none`} />
                {prod.imageUrl ? (
                  <Image src={prod.imageUrl} alt={prod.name} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover transform transition-transform duration-500 group-hover:scale-110" />
                ) : (
                  <div className="flex flex-col items-center transform transition-transform duration-250 group-hover:scale-105 z-20">
                    <span className="text-[#1e3a8a] text-5xl md:text-6xl font-black tracking-tighter lowercase italic">hineet</span>
                    <span className="text-[#525252] text-[0.65rem] md:text-xs font-bold tracking-[0.25em] uppercase mt-3">A Tech Company</span>
                  </div>
                )}
              </div>

              {/* Bottom Text Content */}
              <div className="pt-6 md:pt-8 flex flex-col flex-1 relative bg-transparent">
                <h3 className="text-2xl md:text-[2.1rem] font-semibold tracking-tight text-[var(--text-primary)] mb-4 leading-[1.2]">
                  {prod.name}
                </h3>
                <p className="text-base md:text-[1.15rem] text-[var(--text-secondary)] mb-8 leading-relaxed font-normal">
                  {prod.shortDescription}
                </p>
                <Link href={`/products/${prod.slug}`} className="mt-auto inline-flex items-center text-sm font-semibold text-[var(--text-secondary)] border-b border-[var(--text-secondary)] pb-0.5 w-fit hover:text-[var(--accent-primary)] hover:border-[var(--accent-primary)] transition-colors duration-200">
                  Explore More
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        {/* Bottom CTA */}
      </div>
    </div>
  );
}
