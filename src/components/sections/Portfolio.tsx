"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const projects = [
  {
    id: 1,
    title: "Роскошная вилла в Алматы",
    before: "https://images.unsplash.com/photo-1590066305974-31e963a6ca0d?auto=format&fit=crop&q=80",
    after: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80",
    size: "col-span-1 md:col-span-2 row-span-2",
  },
  {
    id: 2,
    title: "Коммерческий центр Астаны",
    before: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80",
    after: "https://images.unsplash.com/photo-1464933058596-3c05f778335c?auto=format&fit=crop&q=80",
    size: "col-span-1 row-span-1",
  },
  {
    id: 3,
    title: "Жилой комплекс",
    before: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80",
    after: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&q=80",
    size: "col-span-1 row-span-1",
  },
];

const BeforeAfterSlider = ({ before, after, title }: { before: string, after: string, title: string }) => {
  const [sliderPos, setSliderPos] = useState(50);

  const handleMove = (e: React.MouseEvent | React.TouchEvent) => {
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const x = 'touches' in e ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
    const position = ((x - rect.left) / rect.width) * 100;
    setSliderPos(Math.min(Math.max(position, 0), 100));
  };

  return (
    <div 
      className="relative w-full h-full overflow-hidden rounded-2xl cursor-ew-resize group"
      onMouseMove={handleMove}
      onTouchMove={handleMove}
    >
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${after})` }}
      />
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ 
          backgroundImage: `url(${before})`,
          clipPath: `inset(0 ${100 - sliderPos}% 0 0)`
        }}
      />
      <div 
        className="absolute top-0 bottom-0 w-1 bg-white z-20"
        style={{ left: `${sliderPos}%` }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-white rounded-full shadow-xl flex items-center justify-center">
          <div className="flex gap-1">
            <div className="w-1 h-3 bg-anthracite/20 rounded-full" />
            <div className="w-1 h-3 bg-anthracite/20 rounded-full" />
          </div>
        </div>
      </div>
      <div className="absolute bottom-6 left-6 z-30 pointer-events-none">
        <h4 className="text-white font-bold text-xl drop-shadow-lg">{title}</h4>
        <div className="flex gap-4 mt-2">
           <span className="text-[10px] uppercase tracking-widest bg-brand-black/40 backdrop-blur-md text-white px-2 py-1 rounded">До</span>
           <span className="text-[10px] uppercase tracking-widest bg-travertine/80 backdrop-blur-md text-brand-black px-2 py-1 rounded font-bold">После</span>
        </div>
      </div>
    </div>
  );
};

export const Portfolio = () => {
  return (
    <section id="portfolio" className="py-32 bg-off-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-travertine font-bold uppercase tracking-[0.3em] text-sm mb-4 block"
          >
            ПОРТФОЛИО
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold text-anthracite"
          >
            Впечатляющие преображения
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 grid-rows-2 gap-6 h-[800px]">
          {projects.map((project) => (
            <motion.div 
              key={project.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className={cn("relative", project.size)}
            >
              <BeforeAfterSlider {...project} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
