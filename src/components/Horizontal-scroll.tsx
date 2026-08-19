"use client"

import { motion, useTransform, useScroll } from "motion/react";
import { useRef } from "react";
import { TextAnimate } from "./ui/text-animate";
import DrawCircleText from "./Drawcircletext";
import {
    Map,
    MapMarker,
    MapPopup,
    MapTileLayer,
    MapZoomControl,
} from "@/components/ui/map"


const Horizontalscroll = () => {
  return (
    <div className="bg-neutral-800">
      <div className="flex h-48 items-center justify-center">
         <TextAnimate animation="scaleUp" by="text">
                    our venue!
                </TextAnimate>
               
      </div>
      <HorizontalScrollCarousel />
      <div className="flex h-48 items-center justify-center">
        <span className="font-semibold uppercase text-neutral-500">
          Scroll up
        </span>
      </div>
    </div>
  );
};

const HorizontalScrollCarousel = () => {
  const targetRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  const x = useTransform(scrollYProgress, [0, 1], ["1%", "-95%"]);

  return (
    <section ref={targetRef} className="relative h-[300vh] bg-neutral-900">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <motion.div style={{ x }} className="flex gap-4">
          {cards.map((card) => {
            return <Card card={card} key={card.id} />;
            
          })}
          <div className="flex flex-col w-100">
             <DrawCircleText/>
              <Map center={[43.6532, -79.3832]}>
                    <MapTileLayer />
                    <MapZoomControl />
                    <MapMarker position={[43.6532, -79.3832]}>
                        <MapPopup>we&apos;re waiting for you</MapPopup>
                    </MapMarker>
                </Map>


          </div>
          
        </motion.div>
        
      </div>
    </section>
  );
};

const Card = ({ card }: { card: CardType }) => {
  return (
    <div
      key={card.id}
      className="group relative h-[450px] w-[450px] overflow-hidden bg-neutral-200"
    >
      <div
        style={{
          backgroundImage: `url(${card.url})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
        className="absolute inset-0 z-0 transition-transform duration-300 group-hover:scale-110"
      ></div>
      
    </div>
  );
};

export default Horizontalscroll;

type CardType = {
  url: string;
  title?: string;
  id: number;
};

const cards: CardType[] = [
  {
    url: "/venue-1.jpg",
    title: "Title 1",
    id: 1,
  },
  {
    url: "/venue-2.jpg",
    title: "Title 2",
    id: 2,
  },
  {
    url: "/venue-3.jpg",
    title: "Title 3",
    id: 3,
  },
  {
    url: "/venue-4.jpg",
    title: "Title 4",
    id: 4,
  },
  {
    url: "/venue-5.jpg",
    title: "Title 5",
    id: 5,
  },
  {
    url: "/venue-6.jpg",
    title: "Title 6",
    id: 6,
  },
  {
    url: "/venue-7.jpg",
    title: "Title 7",
    id: 7,
  },
];