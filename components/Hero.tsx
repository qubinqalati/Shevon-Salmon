"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { Youtube, Mail, MapPin } from "lucide-react";

const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance animations
      gsap.from(textRef.current?.children || [], {
        y: 100,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power4.out",
      });

      gsap.from(imageRef.current, {
        x: 100,
        opacity: 0,
        duration: 1.5,
        ease: "power3.out",
      });

      // Glow pulse animation
      gsap.to(".cta-glow", {
        boxShadow: "0 0 30px rgba(255, 122, 0, 0.6)",
        duration: 1.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center pt-24 overflow-hidden"
      id="home"
    >
      <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <div ref={textRef} className="z-10">
          <h2 className="text-accent font-bold tracking-widest uppercase mb-4 text-sm md:text-base">
            Tech Content Creator • YouTuber • Digital Creator
          </h2>
          <h1 className="text-6xl md:text-8xl font-black mb-6 leading-[0.9]">
            SHEVON <br />
            <span className="text-accent">SALMON</span>
          </h1>
          <p className="text-text-secondary text-lg md:text-xl max-w-lg mb-8 leading-relaxed">
            Focused on technology, reviews, and engaging digital content.
            Join me as I explore the latest gear and storytelling techniques.
          </p>

          <div className="flex flex-wrap gap-6 mb-10">
            <div className="flex items-center gap-2 text-white/60">
              <Mail size={18} className="text-accent" />
              <span>Contact Me</span>
            </div>
            <div className="flex items-center gap-2 text-white/60">
              <Youtube size={18} className="text-accent" />
              <span>YouTube</span>
            </div>
            <div className="flex items-center gap-2 text-white/60">
              <MapPin size={18} className="text-accent" />
              <span>Worldwide</span>
            </div>
          </div>

          <button className="cta-glow px-10 py-5 rounded-full bg-accent text-white font-black text-lg transition-transform hover:scale-105 active:scale-95 flex items-center gap-3">
            <Youtube size={24} />
            WATCH ON YOUTUBE
          </button>
        </div>

        {/* Right Image */}
        <div
          ref={imageRef}
          className="relative aspect-square md:aspect-auto md:h-[80vh] flex items-center justify-center pt-10"
        >
          {/* Backlight Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-accent/20 blur-[120px] rounded-full pointer-events-none"></div>

          <div className="relative w-full h-full max-h-[700px] overflow-hidden rounded-3xl border border-glass-border">
            <Image
              src="/images/hero-img.jpg"
              alt="Shevon Salmon"
              fill
              className="object-cover object-center drop-shadow-[0_0_50px_rgba(255,122,0,0.3)] transition-transform duration-700 hover:scale-105"
              priority
            />
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute -bottom-24 left-0 w-full h-48 bg-gradient-to-t from-background to-transparent z-10 pointer-events-none"></div>
    </section>
  );
};

export default Hero;
