"use client";

import React from "react";
import { Youtube, Instagram, Twitter, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="py-12 px-6 border-t border-glass-border bg-background">
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="text-2xl font-black tracking-tighter">
          SHEVON<span className="text-accent">SALMON</span>
        </div>

        <div className="flex gap-8">
          <a href="#" className="text-text-secondary hover:text-accent transition-colors"><Youtube size={24} /></a>
          <a href="#" className="text-text-secondary hover:text-accent transition-colors"><Instagram size={24} /></a>
          <a href="#" className="text-text-secondary hover:text-accent transition-colors"><Twitter size={24} /></a>
          <a href="#" className="text-text-secondary hover:text-accent transition-colors"><Mail size={24} /></a>
        </div>

        <div className="text-sm text-text-secondary" suppressHydrationWarning>
          © {new Date().getFullYear()} Shevon Salmon. All rights reserved. {" "}
          <a 
            href="https://www.houseofnqalati.co.za" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-accent underline decoration-accent hover:opacity-80 transition-all font-medium"
          >
            Website design by House Of Nqalati
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
