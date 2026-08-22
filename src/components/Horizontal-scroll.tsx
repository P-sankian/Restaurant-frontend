
"use client";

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
} from "@/components/ui/map";

const Horizontalscroll = () => {
  return (
    <div className="spotty-bg-[#ffb900] spotty-dot-xl spotty-spacing-xl spotty-opacity-30">
      <div className="flex h-48 items-center justify-center">
        <TextAnimate
          as="h2"
          animation="scaleUp"
          by="text"
          className="font-comic text-5xl tracking-wide text-[#17140f] uppercase drop-shadow-[3px_3px_0px_rgba(255,255,255,0.6)] md:text-7xl"
        >
          our venue!
        </TextAnimate>
      </div>
      <HorizontalScrollCarousel />
     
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
    <section
      ref={targetRef}
      id="venue-map-anchor"
      className="relative scroll-mt-24 h-[300vh] spotty-bg-[#ffb900] spotty-dot-xl spotty-spacing-xl spotty-opacity-30"
    >
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <motion.div style={{ x }} className="flex gap-6">
          {cards.map((card) => {
            return <Card card={card} key={card.id} />;
          })}
          <div className="flex w-100 flex-col gap-4">
            <div className="border-[4px] border-black bg-[#f2e9da] p-4 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
              <DrawCircleText />
            </div>
            <div className="h-[350px] overflow-hidden border-[4px] border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
              <Map center={[43.6532, -79.3832]} className="h-full w-full">
                <MapTileLayer />
                <MapZoomControl />
                <MapMarker position={[43.6532, -79.3832]}>
                  <MapPopup>we&apos;re waiting for you</MapPopup>
                </MapMarker>
              </Map>
            </div>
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
      className="group relative h-[450px] w-[450px] shrink-0 -rotate-2 overflow-hidden border-[4px] border-black bg-[#f2e9da] p-2 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] transition-transform duration-200 even:rotate-2 hover:-translate-x-[2px] hover:-translate-y-[2px] hover:shadow-[10px_10px_0px_0px_rgba(0,0,0,1)]"
    >
      <div className="relative h-full w-full overflow-hidden border-2 border-black/70">
        <div
          style={{
            backgroundImage: `url(${card.url})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
          className="absolute inset-0 z-0 transition-transform duration-300 group-hover:scale-110"
        />
      </div>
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
  { url: "/venue-1.jpg", title: "Title 1", id: 1 },
  { url: "/venue-2.jpg", title: "Title 2", id: 2 },
  { url: "/venue-3.jpg", title: "Title 3", id: 3 },
  { url: "/venue-4.jpg", title: "Title 4", id: 4 },
  { url: "/venue-5.jpg", title: "Title 5", id: 5 },
  { url: "/venue-6.jpg", title: "Title 6", id: 6 },
  { url: "/venue-7.jpg", title: "Title 7", id: 7 },
];