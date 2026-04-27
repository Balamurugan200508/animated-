"use client";

import { useEffect, useState, useRef } from "react";
import ScrollCanvas from "@/components/ScrollCanvas";

export default function Home() {
  const [portfolioFinished, setPortfolioFinished] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.data === "portfolioEnded") {
        setPortfolioFinished(true);
        // Allow scrolling on body once portfolio is done
        document.body.style.overflow = "auto";
      }
    };

    // Prevent scrolling while portfolio is playing
    document.body.style.overflow = "hidden";
    
    window.addEventListener("message", handleMessage);
    return () => {
      window.removeEventListener("message", handleMessage);
      document.body.style.overflow = "auto";
    };
  }, []);

  return (
    <main className="bg-[#050505] min-h-screen relative">
      {/* The portfolio iframe overlay */}
      <div 
        className={`fixed inset-0 z-50 transition-opacity duration-1000 ease-in-out ${
          portfolioFinished ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
      >
        <iframe 
          ref={iframeRef}
          src="/portfolio.html" 
          className="w-full h-full border-none"
          title="Portfolio Experience"
        />
      </div>

      {/* The Bike Scrollytelling Experience */}
      <ScrollCanvas />
      <section className="h-screen flex flex-col items-center justify-center text-center bg-[#050505]">
        <h3 className="text-3xl text-white/80 font-light tracking-tight mb-4">The Journey Continues</h3>
        <p className="text-white/40 uppercase tracking-widest text-sm">Scroll down for more</p>
      </section>
    </main>
  );
}
