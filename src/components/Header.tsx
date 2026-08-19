"use client"
import { motion, useScroll, useMotionValueEvent } from "motion/react"
import { useState } from "react"
import Image from "next/image"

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
          <Link href={"/"}>Home</Link>
          <Link href={"/menu"}>Menu</Link>
          <Link href={"/About"}>Contact</Link>
          </div>
          <p className="text-white">sda</p> {/*this is either the address or login button, not sure*/}
          
        </motion.header>
    )
}