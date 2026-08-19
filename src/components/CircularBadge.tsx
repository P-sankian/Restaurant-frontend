"use client";

import { motion } from "framer-motion";

interface CircularBadgeProps {
  text: string;
}


export default function CircularBadge({ text }: CircularBadgeProps) {
  const pathId = "circular-badge-path";
  const looped = `${text.toUpperCase()} • ${text.toUpperCase()} • `;

  return (
    <motion.div
      className="h-20 w-20 shrink-0 md:h-24 md:w-24"
      animate={{ rotate: 360 }}
      transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
      aria-hidden
    >
      <svg viewBox="0 0 100 100" className="h-full w-full">
        <defs>
          <path id={pathId} d="M 50,50 m -35,0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0" />
        </defs>
        <circle cx="50" cy="50" r="48" className="fill-[#5c1a20]" />
        <text className="fill-[#f2f4dd]" style={{ fontSize: "7.5px", letterSpacing: "0.15em" }}>
          <textPath href={`#${pathId}`} startOffset="0%">
            {looped}
          </textPath>
        </text>
        <circle cx="50" cy="50" r="13" className="fill-[#f2f4dd]" />
      </svg>
      <span className="sr-only">{text}</span>
    </motion.div>
  );
}