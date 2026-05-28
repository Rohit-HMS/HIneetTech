"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

export default function VisionMissionSection() {
  return (
    <section className="relative w-full z-10 bg-[#050505] border-t border-[#262626] overflow-hidden py-32">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-24 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col"
          >
            <div className="mb-16">
              <h2 className="text-[#FFFFFF] text-lg md:text-3xl font-light tracking-wide leading-[1.1] drop-shadow-sm">
                Our vision
              </h2>
              <div className="w-16 h-1 bg-[#60A5FA] mt-2 mb-4 rounded-full" />
              <p className="text-sm md:text-base text-[#737373] leading-relaxed font-medium">
                Hineet Tech envisions a future where adaptability, innovation, and sustainability form the foundation of enduring success. We foster excellence and trust, empowering our businesses to lead industries and impact society.
              </p>
            </div>

            <div>
              <h2 className="text-[#FFFFFF] text-lg md:text-3xl font-light tracking-wide leading-[1.1] drop-shadow-sm">
                Our mission
              </h2>
              <div className="w-16 h-1 bg-[#60A5FA] mt-2 mb-4 rounded-full" />
              <p className="text-sm md:text-base text-[#737373] leading-relaxed font-medium">
                To endure, evolve, and empower – we aim to build institutions that redefine the future, shape societies, and embody the promise of permanence through constant reinvention.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full aspect-[4/3] md:aspect-square lg:aspect-[4/3] rounded-3xl overflow-hidden border border-[#262626]"
          >
            <Image
              src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop"
              alt="Futuristic glowing city"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </motion.div>
        </div>

        {/* ─── CULTURE SECTION ─── */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full aspect-[4/3] md:aspect-square lg:aspect-[4/3] rounded-3xl overflow-hidden border border-[#262626] order-2 md:order-1"
          >
            <Image
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop"
              alt="Team collaborating"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col order-1 md:order-2"
          >
            <h2 className="text-[#FFFFFF] text-lg md:text-3xl font-light tracking-wide leading-[1.1] drop-shadow-sm">
              Working at Hineet
            </h2>
            <div className="w-16 h-1 bg-[#60A5FA] mt-2 mb-4 rounded-full" />
            <p className="text-sm md:text-base text-[#737373] leading-relaxed font-medium mb-12">
              This place is designed to make you feel uncomfortable.
            </p>

            <Link href="/culture">
              <motion.button
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="px-8 py-5 bg-[#FFFFFF] text-[#2563EB] rounded-xl font-bold text-lg hover:bg-[#E5E5E5] hover:text-[#1D4ED8] transition-colors shadow-lg w-fit"
              >
                Learn more about our culture
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
