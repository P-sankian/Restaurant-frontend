"use client"
import { motion, useScroll, useMotionValueEvent } from "motion/react"
import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"

import Link from "next/link"

export default function Header() {

    const { scrollY } = useScroll()
    const [hidden, setHidden] = useState(false)

    useMotionValueEvent(scrollY, "change", (current) => {
        const previous = scrollY.getPrevious() ?? 0
        if (current > previous && current > 150) {
            setHidden(true)
        } else {
            setHidden(false)
        }
    })

    return (
        <motion.header className=" flex flex-row items-center justify-between fixed top-0 left-0 right-0 z-50 border-b border-gray-500  shadow-sm  bg-transparent  px-15 backdrop-blur-3xl " 
        animate={{
                    y: hidden ? -140 : 0,
                    opacity: hidden ? 0 : 1,
                }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
        
        >
          <Image src="/restaurant-logo.png" alt="logo" width={100} height={100}/>
           <div className="flex flex-row items-center justify-around gap-10 text-white">
          <Button asChild variant="accent" className="font-comic uppercase tracking-wide bg-pink-300">
              <Link href={"/"}>Home</Link>
            </Button>
            <Button asChild variant="accent" className="font-comic uppercase tracking-wide bg-indigo-300">
              <Link href={"/menu"}>Menu</Link>
            </Button>
            <Button asChild variant="accent" className="font-comic uppercase tracking-wide bg-red-400">
              <Link href={"/About"}>Contact</Link>
            </Button>
          </div>
          <Button asChild variant="accent" className="font-comic uppercase tracking-wide bg-green-400">
              <Link href={"/#venue-map-anchor"}
                onClick={(e) => {
                const el = document.getElementById("venue-map-anchor");
                if (el) {
                    e.preventDefault();
                    el.scrollIntoView({ behavior: "smooth" });
                }
                
                }}>
                our address</Link>
            </Button>
          
          
        </motion.header>
    )
}