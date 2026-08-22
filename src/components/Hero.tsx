"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const textY = useTransform(scrollYProgress, [0, 1], [0, 150]);       // px
  const foregroundY = useTransform(scrollYProgress, [0, 1], [0, -60]); // px

  return (
    <div
      ref={ref}
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden spotty-bg-[#ffb900] spotty-dot-xl spotty-spacing-xl spotty-opacity-30"
    >
      {/* Layer 1: background */}
      <Image
        src="/burger-hero.png"
        alt="burger hero"
        fill
        priority
        className="object-cover"
      />

      {/* Layer 2: text */}
      <motion.div
        style={{ y: textY }}
        className="absolute top-[39%] z-10 flex w-full max-w-4xl -translate-y-1/2 flex-col items-center gap-4 px-4 text-center"
      >
        <h1 className="font-comic text-4xl font-bold tracking-tight text-neutral-100  md:text-6xl">
          Burger!
        </h1>
       
      </motion.div>

      {/* Layer 3: foreground */}
      <div
        className="absolute inset-0 z-20 overflow-hidden"
        style={{
          clipPath: "polygon(0 55%, 45% 48%, 65% 38%, 100% 20%, 100% 100%, 0 100%)",
        }}
      >
        <motion.div style={{ y: foregroundY }} className="absolute -inset-y-[10%] inset-x-0">
          <Image src="/burger-hero.png" alt="" fill priority className="object-cover" />
        </motion.div>
      </div>
    </div>
  );
}