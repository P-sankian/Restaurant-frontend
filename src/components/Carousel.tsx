import { TextAnimate } from "./ui/text-animate";
import { Marquee } from "./ui/marquee";

import {
  ScrollVelocityContainer,
  ScrollVelocityRow,
} from "./ui/scroll-based-velocity";

import Image from "next/image";
import { cn } from "@/lib/utils";

const image_list = [
  "/burger-1.jpg",
  "/burger-2.jpg",
  "/burger-3.jpg",
  "/burger-4.jpg",
  "/burger-5.jpg",
  "/burger-6.jpg",
];

const Image_card = ({ img, index }: { img: string; index: number }) => {
  const rotate = index % 2 === 0 ? "-rotate-2" : "rotate-2";

  return (
    <figure
      className={cn(
        "group relative mx-3 h-100 w-full shrink-0 cursor-pointer overflow-hidden border-[4px] border-black p-2 sm:w-80",
        "bg-[#f2e9da] shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]",
        "transition-transform duration-200 hover:-translate-x-[2px] hover:-translate-y-[2px] hover:shadow-[10px_10px_0px_0px_rgba(0,0,0,1)]",
        rotate,
      )}
    >
      {/* inner frame */}
      <div className="relative h-full w-full overflow-hidden border-2 border-black/70">
        <Image src={img} alt="Burger" fill className="object-cover" />
      </div>

      {/* corner wedge, same accent as the menu cards */}
      <div
        className="pointer-events-none absolute top-0 right-0 z-20 h-0 w-0"
        style={{
          borderStyle: "solid",
          borderWidth: "0 24px 24px 0",
          borderColor: "transparent #17140f transparent transparent",
        }}
      />
    </figure>
  );
};

export default function Carousel() {
  return (
    <div className="flex flex-col items-center gap-4 py-10 spotty-bg-[#ffb900] spotty-dot-xl spotty-spacing-xl spotty-opacity-30">
      <TextAnimate
        as="h2"
        animation="scaleUp"
        by="text"
        className="font-comic text-5xl tracking-wide text-[#17140f] uppercase drop-shadow-[3px_3px_0px_rgba(255,255,255,0.6)] md:text-7xl"
      >
        Born to be tasty
      </TextAnimate>

      <div className="relative flex h-[500px] w-full flex-row items-center justify-center overflow-hidden">
        <Marquee repeat={4}>
          {image_list.map((image, index) => (
            <Image_card key={image} img={image} index={index} />
          ))}
        </Marquee>
        {/* fade shadows removed */}
      </div>

      <p className="w-72 text-center text-[20px] leading-relaxed font-medium font-mouse text-[#17140f]/80 md:w-96">
  We started with a food truck and a dream: to bring real,
  unapologetic flavor to burger lovers. No shortcuts, no
  compromises—just good food, great vibes, and even better company.
</p>

      <div className="my-10 w-full bg-black py-4 text-white">
        <div className="relative flex w-full flex-col items-center justify-center overflow-hidden">
          <ScrollVelocityContainer className="font-comic text-4xl tracking-[-0.02em] uppercase md:text-7xl md:leading-20">
            <ScrollVelocityRow baseVelocity={20} direction={1}>
              The chef selection / our burgers /
            </ScrollVelocityRow>
          </ScrollVelocityContainer>
          
        </div>
        
      </div>
      <div className="flex flex-col items-center justify-center gap-5 py-10 ">
        <TextAnimate
        as="h2"
        animation="scaleUp"
        by="text"
        className="font-comic text-5xl tracking-wide text-[#17140f] uppercase drop-shadow-[3px_3px_0px_rgba(255,255,255,0.6)] md:text-7xl"
      >
        our best bites
      </TextAnimate>

        <p className="w-72 text-center text-[20px] leading-relaxed font-medium font-mouse text-[#17140f]/80 md:w-96">
          Every burger starts with handpicked, premium-quality meats,
          perfectly seasoned and grilled to juicy perfection. We dont just
          settle for the ordinary; our buns are freshly baked, our toppings
          are always crisp, and every sauce is crafted in-house for that
          perfect, bold flavor.
        </p>
      </div>
    </div>
  );
}