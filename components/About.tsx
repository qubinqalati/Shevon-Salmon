"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    gsap.fromTo(
      card,
      { y: 100, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      }
    );
  }, []);

  return (
    <section ref={sectionRef} className="py-24 px-6 relative" id="about">
      <div className="container mx-auto max-w-4xl">
        <div
          ref={cardRef}
          className="glass-card p-12 md:p-20 relative overflow-hidden group"
        >
          {/* Subtle decoration */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 blur-3xl group-hover:bg-accent/10 transition-colors"></div>
          
          <h2 className="text-3xl md:text-5xl font-black mb-8">
            PASSION FOR <span className="text-accent">TECHNOLOGY</span>
          </h2>
          
          <p className="text-xl md:text-2xl text-text-secondary leading-relaxed">
            Shevon Salmon is a tech-focused YouTube creator specializing in reviews, tutorials, and digital storytelling. 
            With a mission to make complex technology accessible and exciting, 
            he delivers high-quality content that engages and informs a global audience.
          </p>
          
          <div className="mt-12 flex items-center gap-4">
            <div className="w-12 h-1 bg-accent"></div>
            <span className="text-sm font-bold uppercase tracking-widest text-accent">About the creator</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
