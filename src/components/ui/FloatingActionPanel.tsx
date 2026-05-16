"use client";

import React from "react";
import { motion } from "framer-motion";
import { Instagram, MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";

export const FloatingActionPanel = () => {
  return (
    <div className="fixed bottom-8 right-8 z-50 flex flex-col gap-4">
      <motion.a
        href="https://instagram.com/mk_group.kz"
        target="_blank"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.1 }}
        className="w-14 h-14 bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] rounded-full flex items-center justify-center text-white shadow-lg"
      >
        <Instagram size={28} />
      </motion.a>

      <motion.a
        href="https://wa.me/77055519888?text=Здравствуйте! Хочу сделать расчет фасада под ключ."
        target="_blank"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.1 }}
        className="relative w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center text-white shadow-lg"
      >
        <motion.span
          animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.2, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute inset-0 bg-[#25D366] rounded-full"
        />
        <MessageCircle size={28} className="relative z-10" />
      </motion.a>
    </div>
  );
};
