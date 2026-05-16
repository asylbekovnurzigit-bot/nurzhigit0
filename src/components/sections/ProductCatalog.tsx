"use client";

import React from "react";
import { motion } from "framer-motion";
import { Layers, Box, Maximize, Droplets } from "lucide-react";
import { AnimatedIcon } from "@/components/icons/AnimatedIcon";
import { cn } from "@/lib/utils";

const products = [
  {
    title: "Жидкий травертин",
    description: "Отделка натуральным камнем с высокой прочностью и эстетикой.",
    icon: Droplets,
    image: "https://images.unsplash.com/photo-1516455590571-18256e5bb9ff?auto=format&fit=crop&q=80",
    color: "bg-[#D9C5B2]",
  },
  {
    title: "EPS декоративные элементы",
    description: "Легкие архитектурные детали для элегантного оформления окон и дверей.",
    icon: Box,
    image: "https://images.unsplash.com/photo-1628744448840-55e114bff5ca?auto=format&fit=crop&q=80",
    color: "bg-anthracite",
  },
  {
    title: "Оконные профили",
    description: "Точные профили для идеальной архитектурной отделки.",
    icon: Maximize,
    image: "https://images.unsplash.com/photo-1505330622279-bf7d7fc918f4?auto=format&fit=crop&q=80",
    color: "bg-sand",
  },
  {
    title: "Сухие смеси",
    description: "Высокотехнологичные клеевые и штукатурные решения для долговечных фасадов.",
    icon: Layers,
    image: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?auto=format&fit=crop&q=80",
    color: "bg-off-white",
  },
];

const ProductCard = ({ product, index }: { product: typeof products[0], index: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      className="group relative overflow-hidden rounded-2xl bg-white aspect-[4/5] flex flex-col justify-end p-8"
    >
      <div className="absolute inset-0 z-0 transition-transform duration-700 group-hover:scale-110">
        <img 
          src={product.image} 
          alt={product.title}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-black/90 via-brand-black/40 to-transparent" />
      </div>

      <div className="relative z-10">
        <AnimatedIcon icon={product.icon} className="mb-4 -ml-2" />
        <h3 className="text-2xl font-bold text-off-white mb-2">{product.title}</h3>
        <p className="text-sand/80 text-sm leading-relaxed mb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-4 group-hover:translate-y-0">
          {product.description}
        </p>
        <div className="h-1 w-0 bg-travertine group-hover:w-full transition-all duration-500" />
      </div>
      
      <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity">
         <span className="text-travertine text-xs uppercase tracking-widest font-bold">Премиум серия</span>
      </div>
    </motion.div>
  );
};

export const ProductCatalog = () => {
  return (
    <section id="products" className="py-32 bg-off-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div className="max-w-2xl">
            <motion.span 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-travertine font-bold uppercase tracking-[0.3em] text-sm mb-4 block"
            >
              Наши решения
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-4xl md:text-6xl font-bold text-anthracite leading-tight"
            >
              Искусство архитектурных <br /> фасадов
            </motion.h2>
          </div>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="text-anthracite/60 max-w-sm text-lg"
          >
            Комплексная экосистема материалов для прочности, теплоизоляции и вечной эстетики.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <ProductCard key={index} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};
