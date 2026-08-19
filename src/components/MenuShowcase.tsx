"use client";

import {
  motion,
  useTransform,
  useMotionTemplate,
  type MotionValue,
} from "framer-motion";

import type { MenuItem } from "@/lib/mock_data";
import MenuItemCard from "./MenuItemCard";

interface MenuShowcaseProps {
  items: MenuItem[];
  progress: MotionValue<number>;
}

export default function MenuShowcase({ items, progress }: MenuShowcaseProps) {
  const count = items.length;

  const fade = (1 / count) * 0.3;

  return (
   
    <div className="relative h-full w-full">
      <BackgroundLayer items={items} progress={progress} fade={fade} />

      {items.map((item, index) => (
        <MenuLayer key={item.id} item={item} index={index} count={count} fade={fade} progress={progress} />
      ))}

      <ProgressDots count={count} progress={progress} />
    </div>
  );
}

function BackgroundLayer({
  items,
  progress,
  fade,
}: {
  items: MenuItem[];
  progress: MotionValue<number>;
  fade: number;
}) {
  const count = items.length;

  const points: number[] = [];
  const fromColors: string[] = [];
  const toColors: string[] = [];

  items.forEach((item, i) => {
    const start = i / count;
    const end = (i + 1) / count;

    const settledStart = i === 0 ? start : start + fade;
    const settledEnd = i === count - 1 ? end : end - fade;

    points.push(settledStart, settledEnd);
    fromColors.push(item.gradientFrom, item.gradientFrom);
    toColors.push(item.gradientTo, item.gradientTo);
  });

  const bgFrom = useTransform(progress, points, fromColors);
  const bgTo = useTransform(progress, points, toColors);
  const background = useMotionTemplate`linear-gradient(155deg, ${bgFrom} 0%, ${bgTo} 100%)`;

  return (
    <motion.div style={{ background }} className="absolute inset-0">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(0,0,0,0.4)_100%)]" />
    </motion.div>
  );
}

function MenuLayer({
  item,
  index,
  count,
  fade,
  progress,
}: {
  item: MenuItem;
  index: number;
  count: number;
  fade: number;
  progress: MotionValue<number>;
}) {
  const start = index / count;
  const end = (index + 1) / count;

  const isFirst = index === 0;
  const isLast = index === count - 1;

  const points: number[] = [];
  const values: number[] = [];

  if (!isFirst) {
    points.push(start);
    values.push(0);
  }

  points.push(isFirst ? start : start + fade, isLast ? end : end - fade);
  values.push(1, 1);

  if (!isLast) {
    points.push(end);
    values.push(0);
  }

  const opacity = useTransform(progress, points, values);
  const pointerEvents = useTransform(opacity, (value) => (value > 0.5 ? "auto" : "none"));

  return (
    <motion.div style={{ opacity, pointerEvents }} className="absolute inset-0">
      <MenuItemCard item={item} />
    </motion.div>
  );
}

function ProgressDots({ count, progress }: { count: number; progress: MotionValue<number> }) {
  return (
    <div className="pointer-events-none absolute right-4 top-1/2 z-20 hidden -translate-y-1/2 flex-col gap-3 md:right-8 md:flex">
      {Array.from({ length: count }).map((_, i) => (
        <Dot key={i} index={i} count={count} progress={progress} />
      ))}
    </div>
  );
}

function Dot({ index, count, progress }: { index: number; count: number; progress: MotionValue<number> }) {
  const segment = 1 / count;
  const start = index * segment;
  const end = start + segment;

  const scale = useTransform(progress, [start - segment * 0.5, start, end, end + segment * 0.5], [0.6, 1, 1, 0.6]);
  const opacity = useTransform(
    progress,
    [start - segment * 0.5, start, end, end + segment * 0.5],
    [0.35, 1, 1, 0.35]
  );

  return <motion.span style={{ scale, opacity }} className="block h-2 w-2 rounded-full bg-[#f2f4dd]" />;
}