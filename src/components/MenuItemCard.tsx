"use client";

import Image from "next/image";
import { motion, type MotionValue } from "framer-motion";
import type { MenuItem } from "@/lib/mock_data";
import { BurstWrapper } from "./ui/burst";

interface MenuItemCardProps {
  item: MenuItem;
  imageY?: MotionValue<string>;
}

export default function MenuItemCard({ item, imageY }: MenuItemCardProps) {
  const { name, description, price, image, ingredients, meta, badgeText } = item;

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden px-6 py-10 md:px-16">
      <h2 className="font-comic absolute top-8 left-1/2 w-full max-w-4xl -translate-x-1/2 px-4 text-center text-[clamp(2rem,6vw,4.5rem)] uppercase leading-[0.95] tracking-tight text-[#f2f4dd] drop-shadow-[3px_3px_0px_rgba(0,0,0,0.6)]">
        {name}
      </h2>
 
      <div className="relative z-10 mt-20 grid w-full max-w-6xl grid-cols-1 items-center gap-8 md:mt-24 md:grid-cols-[280px_1fr_260px]">
        
        <div className="relative order-2 -rotate-2 border-[4px] border-black bg-[#f2f4dd] p-5 text-[#3a1418] shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] md:order-1">
          <h3 className="font-comic mb-3 text-lg tracking-wide uppercase">
            Ingredients
          </h3>

          {(meta?.date || meta?.baker) && (
            <div className="font-mouse mb-3 space-y-0.5 text-[16px] uppercase tracking-wide opacity-80">
              {meta?.date && <p>Date : {meta.date}</p>}
              {meta?.baker && <p>Baker : {meta.baker}</p>}
            </div>
          )}

          <ul className="font-mouse space-y-1 border-t-2 border-dashed border-[#3a1418]/40 pt-2 text-[16px]">
            {ingredients.map((ing) => (
              <li key={ing.name} className="flex justify-between gap-4">
                <span>&bull; {ing.name}</span>
                <span>{ing.amount}</span>
              </li>
            ))}
          </ul>

          {(meta?.totalWeight || meta?.calories) && (
            <div className="font-mouse mt-2 space-y-0.5 border-t-2 border-dashed border-[#3a1418]/40 pt-2 text-[16px]">
              {meta?.totalWeight && (
                <div className="flex justify-between">
                  <span>Total Weight</span>
                  <span>{meta.totalWeight}</span>
                </div>
              )}
              {meta?.calories && (
                <div className="flex justify-between">
                  <span>Calories</span>
                  <span>{meta.calories}</span>
                </div>
              )}
            </div>
          )}

          {meta?.allergens && (
            <p className="font-mouse mt-2 text-[16px] uppercase opacity-70">
              Allergens: {meta.allergens}
            </p>
          )}

          {/* corner wedge*/}
          <div
            className="pointer-events-none absolute top-0 right-0 h-0 w-0"
            style={{
              borderStyle: "solid",
              borderWidth: "0 22px 22px 0",
              borderColor: "transparent #3a1418 transparent transparent",
            }}
          />
        </div>

        <motion.div
          style={{ y: imageY }}
          className="relative order-1 mx-auto h-[240px] w-[240px] md:order-2 md:h-[380px] md:w-[380px]"
        >
          <Image
            src={image}
            alt={name}
            fill
            sizes="(max-width: 768px) 240px, 380px"
            className="object-contain drop-shadow-2xl"
            priority
          />
        </motion.div>

        <div className="order-3 flex flex-col items-center gap-4 text-center md:items-end md:text-right">
          {badgeText && 
          
          
          
          
          
          
          <BurstWrapper
    huggingStyle="elliptical"
    heightVariance={22}
    flatteryFactor={1.4}
    peakSeparation={9}
    curvedDips={false}
    borders={[{ scale: 1.12, color: "#3a1418" }]}
    containerClassName="h-[110px] w-[110px] shrink-0"
    className="flex h-full w-full items-center justify-center bg-[#f2f4dd] p-3 text-center"
  >
    <span className="font-display text-[11px] leading-tight tracking-wide text-[#3a1418] uppercase">
      chef&apos;s special
    </span>
  </BurstWrapper>}




          <p className="font-mouse text-[16px] max-w-[220px] text-xs leading-relaxed tracking-wide text-[#f2f4dd]/90 uppercase">
            {description}
          </p>
          <p className="font-comic text-4xl text-[#f2f4dd]">
            {price.toFixed(2)}$
          </p>
        </div>
      </div>
    </div>
  );
}