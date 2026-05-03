"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Briefcase, Video, Monitor } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const Experience = () => {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".timeline-item", {
        x: (index) => (index % 2 === 0 ? -50 : 50),
        opacity: 0,
        duration: 1,
        stagger: 0.3,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const items = [
    {
      title: "YouTube Content Creator",
      desc: "Creates engaging tech content and reviews for a global audience, focusing on cinematic quality and deep tech insights.",
      icon: <Video size={24} />,
      year: "2020 - Present",
    },
    {
      title: "Video Editor",
      desc: "Edits cinematic and engaging videos using professional tools like Premiere Pro and After Effects.",
      icon: <Briefcase size={24} />,
      year: "2018 - 2020",
    },
    {
      title: "Tech Reviewer",
      desc: "Reviews gadgets and technology products, providing honest feedback and technical analysis.",
      icon: <Monitor size={24} />,
      year: "2016 - 2018",
    },
  ];

  return (
    <section ref={containerRef} className="py-24 px-6 relative" id="contact">
      <div className="container mx-auto max-w-4xl">
        <h2 className="text-4xl md:text-6xl font-black mb-20 text-center">
          JOURNEY <span className="text-accent">& EXPERIENCE</span>
        </h2>

        <div className="relative space-y-12">
          {/* Timeline Line */}
          <div className="absolute left-1/2 -translate-x-1/2 w-1 h-full bg-glass-border hidden md:block"></div>

          {items.map((item, index) => (
            <div
              key={item.title}
              className={`timeline-item flex flex-col md:flex-row items-center gap-8 ${
                index % 2 !== 0 ? "md:flex-row-reverse" : ""
              }`}
            >
              <div className="flex-1 w-full">
                <div className="glass-card p-8 hover:border-accent/40 transition-colors">
                  <span className="text-accent font-bold text-sm mb-2 block">{item.year}</span>
                  <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
                  <p className="text-text-secondary leading-relaxed">{item.desc}</p>
                </div>
              </div>

              {/* Icon Hub */}
              <div className="z-10 w-16 h-16 rounded-full glass flex items-center justify-center text-accent ring-8 ring-background">
                {item.icon}
              </div>

              <div className="flex-1 hidden md:block"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
