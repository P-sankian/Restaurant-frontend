"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import type { MenuItem } from "@/lib/mock_data";
import MenuShowcase from "./MenuShowcase";

export interface MenuGroup {
  id: string;
  items: MenuItem[];
}

// how far  a menu drifts horizontally while it fades in/out 

const DRIFT_PX = 80;

interface MenuCarouselProps {
  menus: MenuGroup[];
}


export default function MenuCarousel({ menus }: MenuCarouselProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const count = menus.length;
 
  const fade = (1 / count) * 0.4;

  return (
    <div ref={containerRef} className="relative" style={{ height: `${count * 100}vh` }}>
      <div className="sticky top-0 h-screen w-screen overflow-hidden">
        {menus.map((menu, index) => (
          <MenuSlide key={menu.id} menu={menu} index={index} count={count} fade={fade} progress={scrollYProgress} />
        ))}
      </div>
    </div>
  );
}

function MenuSlide({
  menu,
  index,
  count,
  fade,
  progress,
}: {
  menu: MenuGroup;
  index: number;
  count: number;
  fade: number;
  progress: MotionValue<number>;
}) {
  const start = index / count;
  const end = (index + 1) / count;
  const isFirst = index === 0;
  const isLast = index === count - 1;

  
  const localStart = isFirst ? start : start + fade;
  const localEnd = isLast ? end : end - fade;
  const localProgress = useTransform(progress, [localStart, localEnd], [0, 1]);

  
  const points: number[] = [];
  const opacityValues: number[] = [];
  const xValues: string[] = [];

  if (!isFirst) {
    points.push(start);
    opacityValues.push(0);
    xValues.push(`${DRIFT_PX}px`);
  }
  points.push(localStart, localEnd);
  opacityValues.push(1, 1);
  xValues.push("0px", "0px");
  if (!isLast) {
    points.push(end);
    opacityValues.push(0);
    xValues.push(`-${DRIFT_PX}px`);
  }

  const opacity = useTransform(progress, points, opacityValues);
  const x = useTransform(progress, points, xValues);
  const pointerEvents = useTransform(opacity, (v) => (v > 0.5 ? "auto" : "none"));

  return (
    <motion.div style={{ opacity, x, pointerEvents }} className="absolute inset-0">
      <MenuShowcase items={menu.items} progress={localProgress} />
    </motion.div>
  );
}