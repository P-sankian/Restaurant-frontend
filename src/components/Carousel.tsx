import { TextAnimate } from "./ui/text-animate"
import { Marquee } from "./ui/marquee"

import {
  ScrollVelocityContainer,
  ScrollVelocityRow,
} from "./ui/scroll-based-velocity"


import Image from "next/image"
import { cn } from "@/lib/utils"

const image_list = [
    "/burger-1.jpg",
    "/burger-2.jpg",
    "/burger-3.jpg",
    "/burger-4.jpg",
    "/burger-5.jpg",
    "/burger-6.jpg",
]
const Image_card = ( {img} : {img : string}) => {
    return (
        
  <figure className={cn(
  "relative h-100 w-full cursor-pointer overflow-hidden  border sm:w-80",
  "border-gray-950/10 bg-gray-950/1 hover:bg-gray-950/5",
  "dark:border-gray-50/10 dark:bg-gray-50/10 dark:hover:bg-gray-50/15"
)}>
  <Image
    src={img}
    alt="Burger"
    fill
    className="object-cover"
  />
</figure>

    )
}
export default function Carousel() {

    return (
        <div className="flex flex-col items-center py-10">
          <TextAnimate animation="scaleUp" by="text">
            Born to be tasty
        </TextAnimate>
           <div className="relative flex h-[500px] w-full flex-row items-center justify-center overflow-hidden">

            <Marquee repeat={4}>
            {image_list.map((image)=> (
                <Image_card key={image} img={image}/>
            ))}
            </Marquee>
             <div className="from-background pointer-events-none absolute inset-x-0 top-0 h-1/4 bg-linear-to-b"></div>
            <div className="from-background pointer-events-none absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t"></div>
           </div>
           <p className="w-60">We started with a food truck and a dream: to bring real, unapologetic flavor to burger lovers. No shortcuts, no compromises—just good food, great vibes, and even better company.</p>

          <div className="bg-black w-full text-white my-10 py-4 ">
           <div className="relative flex w-full flex-col items-center justify-center overflow-hidden">
      <ScrollVelocityContainer className="text-4xl font-bold tracking-[-0.02em] md:text-7xl md:leading-20">
        <ScrollVelocityRow baseVelocity={20} direction={1}>
           The chef selection / our burgers /  
        </ScrollVelocityRow>
    
      </ScrollVelocityContainer>
     
    </div>
          </div>
        </div>
    )
   

}