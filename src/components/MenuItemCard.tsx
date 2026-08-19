"use client";

import Image from "next/image";
import { motion, type MotionValue } from "framer-motion";
import type { MenuItem } from "@/lib/mock_data";
import CircularBadge from "./CircularBadge";

interface MenuItemCardProps {
  item: MenuItem;
  
  imageY?: MotionValue<string>;
}

// Zig-zag / perforated bottom edge for the receipt ticket
const TICKET_CLIP =
  "polygon(0 0,100% 0,100% 94%,95% 100%,90% 94%,85% 100%,80% 94%,75% 100%,70% 94%,65% 100%,60% 94%,55% 100%,50% 94%,45% 100%,40% 94%,35% 100%,30% 94%,25% 100%,20% 94%,15% 100%,10% 94%,5% 100%,0 94%)";

export default function MenuItemCard({ item, imageY }: MenuItemCardProps) {
  const { name, description, price, image, ingredients, meta, badgeText } = item;

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden px-6 py-10 md:px-16">
      <h2 className="font-display absolute top-8 left-1/2 w-full max-w-4xl -translate-x-1/2 px-4 text-center text-[clamp(2rem,6vw,4.5rem)] uppercase leading-[0.95] tracking-tight text-[#f2f4dd]">
        {name}
      </h2>

      <div className="relative z-10 mt-20 grid w-full max-w-6xl grid-cols-1 items-center gap-8 md:mt-24 md:grid-cols-[280px_1fr_260px]">
        
        <div
          className="font-mono relative order-2 -rotate-2 bg-[#f2f4dd] p-5 text-[#3a1418] shadow-xl md:order-1"
          style={{ clipPath: TICKET_CLIP }}
        >
          <h3 className="mb-3 text-base font-bold uppercase tracking-wide">Ingredients</h3>

          {(meta?.date || meta?.baker) && (
            <div className="mb-3 space-y-0.5 text-[11px] uppercase opacity-80">
              {meta?.date && <p>Date : {meta.date}</p>}
              {meta?.baker && <p>Baker : {meta.baker}</p>}
            </div>
          )}

          <ul className="space-y-1 border-t border-dashed border-[#3a1418]/40 pt-2 text-[12px]">
            {ingredients.map((ing) => (
              <li key={ing.name} className="flex justify-between gap-4">
                <span>&bull; {ing.name}</span>
                <span>{ing.amount}</span>
              </li>
            ))}
          </ul>

          {(meta?.totalWeight || meta?.calories) && (
            <div className="mt-2 space-y-0.5 border-t border-dashed border-[#3a1418]/40 pt-2 text-[12px]">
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
            <p className="mt-2 text-[10px] uppercase opacity-70">Allergens: {meta.allergens}</p>
          )}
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
          {badgeText && <CircularBadge text={badgeText} />}
          <p className="font-mono max-w-[220px] text-xs uppercase leading-relaxed tracking-wide text-[#f2f4dd]/90">
            {description}
          </p>
          <p className="font-display text-4xl text-[#f2f4dd]">{price.toFixed(2)}$</p>
        </div>
      </div>
    </div>
  );
}