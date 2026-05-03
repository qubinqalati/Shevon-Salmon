"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Cpu, Video, Palette, Sparkles, Wand2 } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const Software = () => {
  const containerRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".tool-card", {
        scale: 0.8,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const tools = [
    { name: "Premiere Pro", icon: <Video className="text-blue-500" size={32} />, desc: "Professional Video Editing" },
    { name: "After Effects", icon: <Sparkles className="text-purple-500" size={32} />, desc: "Motion Graphics & VFX" },
    { name: "Photoshop", icon: <Palette className="text-blue-400" size={32} />, desc: "Graphic Design & Thumbnails" },
    { name: "CapCut", icon: <Wand2 className="text-white" size={32} />, desc: "Short-form Content" },
    { name: "AI Tools", icon: <Cpu className="text-accent" size={32} />, desc: "Workflow Optimization" },
  ];

  return (
    <section ref={containerRef} className="py-24 px-6 bg-accent/5" id="work">
      <div className="container mx-auto">
        <div className="glass-card p-12 md:p-20 border-accent/20">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black mb-4">SOFTWARE & <span className="text-accent">TOOLS</span></h2>
            <p className="text-text-secondary max-w-2xl mx-auto">
              Equipped with industry-standard software to deliver high-quality cinematic results.
            </p>
          </div>

          <div ref={gridRef} className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {tools.map((tool) => (
              <div 
                key={tool.name} 
                className="tool-card glass p-8 rounded-xl flex flex-col items-center text-center gap-4 hover:border-accent group transition-all duration-300"
              >
                <div className="p-4 rounded-full bg-white/5 group-hover:scale-110 transition-transform">
                  {tool.icon}
                </div>
                <div>
                  <h4 className="font-bold text-white mb-1">{tool.name}</h4>
                  <p className="text-xs text-text-secondary">{tool.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Software;
