"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CheckCircle2 } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const Skills = () => {
  const containerRef = useRef<HTMLElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from([leftRef.current, rightRef.current], {
        y: 60,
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

  const skillsLeft = [
    "Tech Content Creation",
    "Video Production",
    "Script Writing",
    "YouTube Strategy",
  ];

  const skillsRight = [
    "Video Editing",
    "Motion Graphics",
    "Color Grading",
    "Storytelling",
  ];

  return (
    <section ref={containerRef} className="py-24 px-6" id="skills">
      <div className="container mx-auto">
        <h2 className="text-4xl md:text-6xl font-black mb-16 text-center">
          CORE <span className="text-accent">SKILLS</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Left Column */}
          <div ref={leftRef} className="glass-card p-10 hover:border-accent/40 transition-colors">
            <h3 className="text-2xl font-bold mb-8 text-accent">Creative Strategy</h3>
            <div className="space-y-6">
              {skillsLeft.map((skill) => (
                <div key={skill} className="flex items-center gap-4 group">
                  <div className="p-2 rounded-full bg-accent/10 text-accent group-hover:bg-accent group-hover:text-white transition-all">
                    <CheckCircle2 size={20} />
                  </div>
                  <span className="text-lg text-white/90">{skill}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column */}
          <div ref={rightRef} className="glass-card p-10 hover:border-accent/40 transition-colors">
            <h3 className="text-2xl font-bold mb-8 text-accent">Technical Production</h3>
            <div className="space-y-6">
              {skillsRight.map((skill) => (
                <div key={skill} className="flex items-center gap-4 group">
                  <div className="p-2 rounded-full bg-accent/10 text-accent group-hover:bg-accent group-hover:text-white transition-all">
                    <CheckCircle2 size={20} />
                  </div>
                  <span className="text-lg text-white/90">{skill}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
