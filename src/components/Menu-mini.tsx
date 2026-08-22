"use client";

import {
  DraggableCardBody,
  DraggableCardContainer,
} from "@/components/ui/draggable-card";
import { BurstWrapper } from "@/components/ui/burst"; 
import { TextAnimate } from "./ui/text-animate";
import Image from "next/image";
import Link from "next/link";

const items = [
  {
    title: "The Smoky BBQ Royale",
    price: "15$",
    description:
      "Bold and smoky! Double patties glazed with BBQ sauce, topped with crispy onion rings, melted pepperjack cheese, and a kick of jalapeños, all wrapped in a soft sesame bun.",
    image: "/burger-menu-1.png",
    className: "absolute top-[30%] left-[38%] rotate-[-6deg]",
  },
  {
    title: "The Classic Street Boss",
    price: "12$",
    description:
      "A tribute to the original — juicy beef patty, melted cheddar, crispy lettuce, ripe tomatoes, and a hint of our secret sauce, all stacked on a toasted brioche bun.",
    image: "/burger-menu-2.png",
    className: "absolute top-[34%] left-[42%] rotate-[4deg]",
  },
  {
    title: "The Cheesy Inferno",
    price: "14$",
    description:
      "Triple layers of melted cheese, spicy chipotle mayo, and a jalapeño-studded patty, finished with a fiery habanero glaze for those who like it hot.",
    image: "/burger-menu-3.png",
    className: "absolute top-[28%] left-[46%] rotate-[-3deg]",
  },
  {
    title: "The Garden Deluxe",
    price: "11$",
    description:
      "A fresh take with a grilled veggie patty, avocado spread, pickled onions, and crisp greens on a toasted whole wheat bun. Light, bright, and full of flavor.",
    image: "/burger-menu-4.png",
    className: "absolute top-[38%] left-[40%] rotate-[5deg]",
  },
  {
    title: "The Double Trouble",
    price: "17$",
    description:
      "Not one, not two, but a stack built for the hungry — double beef, double cheese, double bacon, all held together with our house steak sauce.",
    image: "/burger-menu-5.png",
    className: "absolute top-[32%] left-[44%] rotate-[-5deg]",
  },
  {
    title: "The Bacon Rebellion",
    price: "16$",
    description:
      "Smoked bacon stacked high, caramelized onions, sharp cheddar, and a drizzle of maple aioli on a toasted pretzel bun. Sweet, salty, and smoky in every bite.",
    image: "/burger-menu-6.png",
    className: "absolute top-[36%] left-[48%] rotate-[6deg]",
  },
];

export default function Menumini() {
  return (
    <div>
      <DraggableCardContainer className="relative flex min-h-screen w-full items-center justify-center overflow-clip ">
        <Image
          src="/table-cloth.jpg"
          alt=""
          fill
          priority
          className="pointer-events-none absolute inset-0 z-0 object-cover"
        />
        <Link
          href={"/menu"}
          className="absolute top-1/2 mx-auto max-w-sm -translate-y-3/4 border-[3px] border-black bg-white px-6 py-3 text-center text-2xl font-black text-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] md:text-4xl"
        >
          check out all of our foods
        </Link>

        {items.map((item, index) => {
          const isDark = index % 2 === 1;
          const dotColor = isDark
            ? "rgba(242,233,218,0.15)"
            : "rgba(23,20,15,0.1)";

          return (
            <DraggableCardBody
              key={item.title}
              className={`${item.className} h-[300px] w-[480px] overflow-hidden rounded-none border-[4px] border-black p-0 shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] ${
                isDark
                  ? "bg-[#141414] text-[#f2e9da]"
                  : "bg-[#f2e9da] text-[#17140f]"
              }`}
            >
              <div className="relative h-full w-full">
                {/* halftone dot texture overlay */}
                <div
                  className="pointer-events-none absolute inset-0 z-10"
                  style={{
                    backgroundImage: `radial-gradient(${dotColor} 1.5px, transparent 1.5px)`,
                    backgroundSize: "8px 8px",
                  }}
                />

                {/* giant faded background title (comic "sound effect" ghost text) */}
                <div
                  className={`pointer-events-none absolute -top-2 left-5 right-0 overflow-hidden whitespace-nowrap text-7xl leading-none font-black tracking-tight uppercase italic ${
                    isDark ? "text-white/[0.07]" : "text-black/[0.06]"
                  }`}
                >
                  {item.title}
                </div>

                {/* price badge — now a BurstWrapper starburst */}
                <div className="absolute top-3 left-3 z-20 h-[68px] w-[68px] rotate-[-8deg]">
                  <BurstWrapper
                    huggingStyle="elliptical"
                    heightVariance={22}
                    flatteryFactor={1.4}
                    peakSeparation={9}
                    curvedDips={false}
                    borders={[{ scale: 1.16, color: "black" }]}
                    containerClassName="h-full w-full"
                    className={`flex h-full w-full items-center justify-center text-sm font-black ${
                      isDark
                        ? "bg-[#f2e9da] text-[#17140f]"
                        : "bg-[#17140f] text-[#f2e9da]"
                    }`}
                  >
                    {item.price}
                  </BurstWrapper>
                </div>

                {/* text content */}
                <div className="relative z-20 flex h-full max-w-[56%] flex-col gap-3 px-10 pt-24 pb-6">
                  <h3
                    className="font-comic text-[28px] leading-tight font-black tracking-wide uppercase"
                    style={{
                      WebkitTextStroke: isDark
                        ? "1px rgba(242,233,218,0.3)"
                        : "1px rgba(23,20,15,0.2)",
                      textShadow: isDark
                        ? "2px 2px 0px rgba(0,0,0,0.6)"
                        : "2px 2px 0px rgba(0,0,0,0.15)",
                    }}
                  >
                    {item.title}
                  </h3>
                  <p className="text-[13px] leading-relaxed opacity-80">
                    {item.description}
                  </p>
                  <button
                    onPointerDown={(e) => e.stopPropagation()}
                    className={`mt-2 w-fit border-[2px] border-current px-6 py-2.5 text-[11px] font-black tracking-widest uppercase shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] transition-transform hover:-translate-x-[1px] hover:-translate-y-[1px] hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] ${
                      isDark
                        ? "bg-[#141414] text-[#f2e9da] shadow-[3px_3px_0px_0px_rgba(242,233,218,0.5)]"
                        : "bg-[#f2e9da] text-[#17140f]"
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

                {/* comic panel corner accent — thick black wedge, top-right */}
                <div
                  className="pointer-events-none absolute top-0 right-0 z-30 h-0 w-0"
                  style={{
                    borderStyle: "solid",
                    borderWidth: "0 28px 28px 0",
                    borderColor: `transparent ${
                      isDark ? "#f2e9da" : "#17140f"
                    } transparent transparent`,
                  }}
                />
              </div>
            </DraggableCardBody>
          );
        })}
      </DraggableCardContainer>
    </div>
  );
}