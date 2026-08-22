import Link from "next/link";

export default function Footer() {
  return (
    <div className="border-[3px] border-black bg-[#f2e9da] shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
    <footer className="spotty-bg-[#17140f] spotty-dot-xl spotty-spacing-xl spotty-opacity-20 border-t-[4px] border-black">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-4 px-6 py-8 text-center md:flex-row md:justify-between md:text-left">
        
        <p className="font-comic text-2xl tracking-wide text-[#f2e9da] uppercase drop-shadow-[2px_2px_0px_rgba(0,0,0,0.8)]">
          Burger!
        </p>

        <nav className="font-mouse flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm tracking-wide text-[#f2e9da]/80 uppercase">
          <Link href="/menu" className="transition-colors hover:text-[#f2e9da]">
            Menu
          </Link>
          <Link href="/about" className="transition-colors hover:text-[#f2e9da]">
            About
          </Link>
          <Link href="/contact" className="transition-colors hover:text-[#f2e9da]">
            Contact
          </Link>
        </nav>

        <p className="font-mouse text-xs tracking-wide text-[#f2e9da]/50 uppercase">
          &copy; {new Date().getFullYear()} Burger! All rights reserved.
        </p>
      </div>
    </footer>
    </div>
  );
}