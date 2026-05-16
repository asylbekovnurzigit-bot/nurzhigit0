"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence, useSpring, useTransform, animate } from "framer-motion";
import { Home, Building2, ChevronRight, Calculator as CalcIcon, Send } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

type Step = 1 | 2 | 3 | 4;

const AnimatedNumber = ({ value }: { value: number }) => {
  const spring = useSpring(value, { mass: 0.8, stiffness: 75, damping: 15 });
  const display = useTransform(spring, (current) => 
    Math.round(current).toLocaleString()
  );

  useEffect(() => {
    spring.set(value);
  }, [value, spring]);

  return <motion.span>{display}</motion.span>;
};

export const Calculator = () => {
  const [step, setStep] = useState<Step>(1);
  const [projectType, setProjectType] = useState<"private" | "commercial" | null>(null);
  const [area, setArea] = useState(150);
  const [material, setMaterial] = useState<string>("Жидкий травертин");
  const [estimate, setEstimate] = useState({ min: 0, max: 0 });

  useEffect(() => {
    const basePrice = material === "Жидкий травертин" ? 12000 : 8000;
    const typeMultiplier = projectType === "commercial" ? 1.2 : 1;
    const min = area * basePrice * typeMultiplier;
    const max = min * 1.4;
    setEstimate({ min, max });
  }, [projectType, area, material]);

  const nextStep = () => setStep((s) => (s + 1) as Step);
  const prevStep = () => setStep((s) => (s - 1) as Step);

  return (
    <section id="calculator" className="py-32 bg-anthracite text-off-white overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Оцените ваш проект</h2>
            <p className="text-travertine/60">Получите предварительный расчет фасада за пару секунд.</p>
          </div>

          <div className="bg-brand-black/50 backdrop-blur-xl border border-off-white/10 rounded-3xl p-8 md:p-12 shadow-2xl">
            {/* Progress Bar */}
            <div className="flex gap-2 mb-12">
              {[1, 2, 3].map((i) => (
                <div 
                  key={i} 
                  className={cn(
                    "h-1 flex-1 rounded-full transition-colors duration-500",
                    step >= i ? "bg-travertine" : "bg-off-white/10"
                  )} 
                />
              ))}
            </div>

            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  <h3 className="text-2xl font-semibold mb-6">Выберите тип проекта</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {[
                      { id: "private", label: "Частный дом", icon: Home },
                      { id: "commercial", label: "Коммерческое здание", icon: Building2 },
                    ].map((type) => (
                      <button
                        key={type.id}
                        onClick={() => {
                          setProjectType(type.id as any);
                          nextStep();
                        }}
                        className={cn(
                          "flex flex-col items-center justify-center p-8 rounded-2xl border-2 transition-all duration-300 group",
                          projectType === type.id 
                            ? "border-travertine bg-travertine/10" 
                            : "border-off-white/10 hover:border-travertine/50 bg-off-white/5"
                        )}
                      >
                        <type.icon size={48} className={cn("mb-4 transition-colors", projectType === type.id ? "text-travertine" : "text-off-white/40 group-hover:text-travertine/70")} />
                        <span className="text-lg font-medium">{type.label}</span>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-12"
                >
                  <div>
                    <h3 className="text-2xl font-semibold mb-2">Площадь стен</h3>
                    <p className="text-off-white/50 mb-8">Переместите ползунок, чтобы указать общую площадь в квадратных метрах.</p>
                    <div className="relative pt-10 pb-4">
                      <input 
                        type="range" 
                        min="50" 
                        max="1000" 
                        value={area}
                        onChange={(e) => setArea(parseInt(e.target.value))}
                        className="w-full h-2 bg-off-white/10 rounded-lg appearance-none cursor-pointer accent-travertine"
                      />
                      <div className="absolute top-0 left-0 right-0 flex justify-between text-xs font-mono text-off-white/30">
                        <span>50 m²</span>
                        <span>500 m²</span>
                        <span>1000 m²</span>
                      </div>
                      <div 
                        className="absolute -bottom-4 left-1/2 -translate-x-1/2 text-4xl font-bold text-travertine"
                        style={{ left: `${(area - 50) / 9.5}%` }}
                      >
                        {area} <span className="text-lg font-light text-off-white/50">m²</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex justify-between pt-8">
                    <Button variant="ghost" onClick={prevStep} className="text-off-white">Назад</Button>
                    <Button variant="secondary" onClick={nextStep}>Далее <ChevronRight size={18} className="ml-2" /></Button>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-8"
                >
                  <h3 className="text-2xl font-semibold mb-6">Выберите материал</h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {["Жидкий травертин", "EPS декоративные элементы", "Эффект кирпича", "Сухие смеси"].map((m) => (
                      <button
                        key={m}
                        onClick={() => setMaterial(m)}
                        className={cn(
                          "p-4 rounded-xl border transition-all text-sm font-medium",
                          material === m 
                            ? "border-travertine bg-travertine text-brand-black" 
                            : "border-off-white/10 hover:border-travertine/50"
                        )}
                      >
                        {m}
                      </button>
                    ))}
                  </div>

                  <div className="mt-12 p-8 rounded-2xl bg-travertine/5 border border-travertine/20 text-center">
                    <p className="text-off-white/60 text-sm uppercase tracking-widest mb-2">Примерный диапазон</p>
                    <div className="text-4xl md:text-5xl font-bold text-travertine mb-4">
                      <AnimatedNumber value={estimate.min} /> - <AnimatedNumber value={estimate.max} /> ₸
                    </div>
                    <p className="text-xs text-off-white/40">*Предварительная оценка с материалами и стандартным монтажом.</p>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4 pt-8">
                    <Button variant="ghost" onClick={prevStep} className="text-off-white flex-1">Изменить параметры</Button>
                    <Button 
                      variant="primary" 
                      className="bg-green-600 hover:bg-green-700 flex-1 gap-2"
                      onClick={() => window.open(`https://wa.me/77055519888?text=${encodeURIComponent(`Здравствуйте! Хочу сделать расчет фасада под ключ. Тип: ${projectType}, Площадь: ${area}м2, Материал: ${material}`)}`, '_blank')}
                    >
                      <Send size={18} /> Получить точный расчет
                    </Button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
