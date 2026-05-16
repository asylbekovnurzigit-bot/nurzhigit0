"use client";

import React from "react";
import { motion } from "framer-motion";
import { Instagram, Star } from "lucide-react";
import { Button } from "@/components/ui/Button";

const reviews = [
  {
    name: "Arman S.",
    role: "Архитектор",
    comment: "Качество травертина MK Group не имеет равных в регионе. Их внимание к деталям при установке превзошло все ожидания.",
    rating: 5
  },
  {
    name: "Elena V.",
    role: "Собственник дома",
    comment: "Преобразили наш старый кирпичный дом в современный шедевр. EPS декор легкий, но выглядит как настоящий камень.",
    rating: 5
  },
  {
    name: "Kairat T.",
    role: "Застройщик",
    comment: "Надежный партнер для крупных объектов. Их сухие смеси и клеи — высшая категория.",
    rating: 5
  }
];

export const SocialProof = () => {
  return (
    <section className="py-32 bg-brand-black text-off-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-8">Нам доверяют архитекторы и девелоперы по всему Казахстану</h2>
              <p className="text-travertine/60 text-lg mb-12 max-w-lg">
                Присоединяйтесь к сообществу из более чем 500 довольных клиентов. Следите за обновлениями и новыми проектами в Instagram.
              </p>
              
              <Button 
                variant="outline" 
                className="border-travertine text-travertine hover:bg-travertine hover:text-brand-black"
                onClick={() => window.open('https://instagram.com/mk_group.kz', '_blank')}
              >
                <Instagram className="mr-2" size={20} /> @mk_group.kz
              </Button>
            </motion.div>
          </div>

          <div className="relative">
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-travertine/10 rounded-full blur-3xl" />
            <div className="space-y-6">
              {reviews.map((review, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2 }}
                  className="bg-anthracite/50 backdrop-blur-md p-8 rounded-2xl border border-off-white/5"
                >
                  <div className="flex gap-1 mb-4">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} size={16} className="fill-travertine text-travertine" />
                    ))}
                  </div>
                  <p className="text-off-white/80 italic mb-6">&quot;{review.comment}&quot;</p>
                  <div>
                    <h4 className="font-bold text-off-white">{review.name}</h4>
                    <span className="text-travertine/60 text-sm">{review.role}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
