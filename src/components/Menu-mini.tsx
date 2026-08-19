"use client";

import {
  DraggableCardBody,
  DraggableCardContainer,
} from "@/components/ui/draggable-card";
import { TextAnimate } from "./ui/text-animate"
import Image from "next/image";
import Link from "next/link";

const items = [
  {
    title: "The Smoky BBQ Royale",
    price: "15$",
    description:
      "Bold and smoky! Double patties glazed with BBQ sauce, topped with crispy onion rings, melted pepperjack cheese, and a kick of jalapeños, all wrapped in a soft sesame bun.",
    image:
      "/burger-menu-1.png",
    className: "absolute top-[30%] left-[38%] rotate-[-6deg]",
  },
  {
    title: "The Classic Street Boss",
    price: "12$",
    description:
      "A tribute to the original — juicy beef patty, melted cheddar, crispy lettuce, ripe tomatoes, and a hint of our secret sauce, all stacked on a toasted brioche bun.",
    image:
      "/burger-menu-2.png",
    className: "absolute top-[34%] left-[42%] rotate-[4deg]",
  },
  {
    title: "The Cheesy Inferno",
    price: "14$",
    description:
      "Triple layers of melted cheese, spicy chipotle mayo, and a jalapeño-studded patty, finished with a fiery habanero glaze for those who like it hot.",
    image:
      "/burger-menu-3.png",
    className: "absolute top-[28%] left-[46%] rotate-[-3deg]",
  },
  {
    title: "The Garden Deluxe",
    price: "11$",
    description:
      "A fresh take with a grilled veggie patty, avocado spread, pickled onions, and crisp greens on a toasted whole wheat bun. Light, bright, and full of flavor.",
    image:
      "/burger-menu-4.png",
    className: "absolute top-[38%] left-[40%] rotate-[5deg]",
  },
  {
    title: "The Double Trouble",
    price: "17$",
    description:
      "Not one, not two, but a stack built for the hungry — double beef, double cheese, double bacon, all held together with our house steak sauce.",
    image:
      "/burger-menu-5.png",
    className: "absolute top-[32%] left-[44%] rotate-[-5deg]",
  },
  {
    title: "The Bacon Rebellion",
    price: "16$",
    description:
      "Smoked bacon stacked high, caramelized onions, sharp cheddar, and a drizzle of maple aioli on a toasted pretzel bun. Sweet, salty, and smoky in every bite.",
    image:
      "/burger-menu-6.png",
    className: "absolute top-[36%] left-[48%] rotate-[6deg]",
  },
];

export default function Menumini() {
  return (
     <div>
        <div className="flex flex-col justify-center items-center py-10 gap-5">
      <TextAnimate animation="scaleUp" by="text">
                our best bites
            </TextAnimate>

            <p className="w-60">Every burger starts with handpicked, premium-quality meats, perfectly seasoned and grilled to juicy perfection. We dont just settle for the ordinary; our buns are freshly baked, our toppings are always crisp, and every sauce is crafted in-house for that perfect, bold flavor.</p>

                </div>




    <DraggableCardContainer className="relative flex min-h-screen w-full items-center justify-center overflow-clip bg-[#efe7d8]">
      <Link href={"/menu"} className="absolute top-1/2 mx-auto max-w-sm -translate-y-3/4 text-center text-2xl bg-white border border-zinc-500 font-black text-black md:text-4xl">
        check out all of our foods
      </Link>

      {items.map((item, index) => {
        const isDark = index % 2 === 1;

        return (
          <DraggableCardBody
            key={item.title}
            className={`${item.className} h-[300px] w-[480px] overflow-hidden rounded-xl p-0 shadow-2xl ${
              isDark
                ? "bg-[#141414] text-[#f2e9da]"
                : "bg-[#f2e9da] text-[#17140f]"
            }`}
          >
            <div className="relative h-full w-full">
              {/* giant faded background title */}
              <div
                className={`pointer-events-none absolute -top-2 left-5 right-0 overflow-hidden whitespace-nowrap font-black uppercase leading-none tracking-tight text-7xl ${
                  isDark ? "text-white/[0.06]" : "text-black/[0.05]"
                }`}
              >
                {item.title}
              </div>

              {/* price badge */}
              <div
                className={`absolute top-5 left-5 z-20 flex h-[62px] w-[62px] items-center justify-center rounded-full text-sm font-semibold ${
                  isDark
                    ? "bg-[#f2e9da] text-[#17140f]"
                    : "bg-[#17140f] text-[#f2e9da]"
                }`}
              >
                {item.price}
              </div>

              {/* text content */}
              <div className="relative z-20 flex h-full max-w-[56%] flex-col gap-3 px-10 pt-24 pb-6">
                <h3 className="text-[28px] font-black uppercase leading-tight tracking-wide">
                  {item.title}
                </h3>
                <p className="text-[13px] leading-relaxed opacity-80">
                  {item.description}
                </p>
                <button
                  onPointerDown={(e) => e.stopPropagation()}
                  className={`mt-2 w-fit rounded-full border border-current px-6 py-2.5 text-[11px] font-medium uppercase tracking-widest transition-colors ${
                    isDark
                      ? "hover:bg-[#f2e9da] hover:text-[#17140f]"
                      : "hover:bg-[#17140f] hover:text-[#f2e9da]"
                  }`}
                >
                  Book Now
                </button>
              </div>

              {/* product image */}
              <Image
                src={item.image}
                alt={item.title}
                width={260}
                height={260}
                className="pointer-events-none absolute -bottom-4 right-2 z-20 h-[220px] w-[220px] object-contain drop-shadow-2xl"
              />
            </div>
          </DraggableCardBody>
        );
      })}
    </DraggableCardContainer>
    </div>
  );
}