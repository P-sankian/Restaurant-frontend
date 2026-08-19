"use client";
//import { ParallaxHeroImages } from "@/components/ui/parallax-hero-images";

import Image from "next/image";

export default function Hero() {
  return (
    <div className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-black dark:bg-neutral-950">
     {/*} <ParallaxHeroImages images={images} imageClassName="object-contain"  className=""/>*/} 
      <Image src={"/burger-hero.jpg"} alt="burger hero" fill={true} className="object-cover"/>
      <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center gap-4 px-4 text-center">
        <h1 className="text-4xl font-bold tracking-tight text-neutral-800  md:text-6xl dark:text-neutral-100 dark:drop-shadow-[0_0_20px_rgba(0,0,0,0.8)] font-comic">
         Burger!
        </h1>
       <p> dadadad</p>
      </div>
    </div>
  );
}

/*const images = [
  "/comic-burger.png",
  "/comic-pizza.png",
  "/comic-fries.png",
  "/comic-wings.png",
  "/comic-fried-chicken.png",
];*/
