"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

const Navbar = () => {
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;

    gsap.to(nav, {
      backgroundColor: "rgba(11, 11, 11, 0.8)",
      backdropFilter: "blur(20px)",
      height: "70px",
      marginTop: "10px",
      borderWidth: "1px",
      borderColor: "rgba(255, 255, 255, 0.15)",
      scrollTrigger: {
        start: "top top",
        end: "50",
        scrub: true,
      },
    });
  }, []);

  const menuItems = ["Home", "About", "Skills", "Work", "Contact"];

  return (
    <nav
      ref={navRef}
      className={cn(
        "fixed top-6 left-1/2 -translate-x-1/2 w-[85%] max-w-7xl h-16 z-50 flex items-center justify-between px-8 rounded-full border border-transparent transition-all duration-300"
      )}
    >
      <div className="text-xl font-bold tracking-tighter text-white">
        SHEVON<span className="text-accent">SALMON</span>
      </div>

      <div className="hidden md:flex items-center gap-8">
        {menuItems.map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            className="text-sm font-medium text-white/80 hover:text-white hover:scale-105 hover:uppercase transition-all duration-300"
          >
            {item}
          </a>
        ))}
      </div>

      <button className="hidden md:block px-6 py-2 rounded-full bg-accent text-white font-bold text-sm hover:scale-105 active:scale-95 transition-all shadow-lg accent-glow">
        Contact
      </button>

      {/* Mobile Menu Icon (Placeholder) */}
      <div className="md:hidden flex flex-col gap-1.5 cursor-pointer">
        <div className="w-6 h-0.5 bg-white"></div>
        <div className="w-6 h-0.5 bg-white"></div>
        <div className="w-4 h-0.5 bg-white self-end"></div>
      </div>
    </nav>
  );
};

export default Navbar;
