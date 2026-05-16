import React from "react";
import { Logo } from "@/components/ui/Logo";
import { Instagram, Phone, Mail, MapPin } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="bg-brand-black text-off-white py-20 border-t border-off-white/5">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 lg:col-span-1">
            <Logo className="text-off-white mb-6" />
            <p className="text-off-white/50 text-sm leading-relaxed max-w-xs">
              Премиальные архитектурные решения для Казахстана. Производим и монтируем качественные фасадные материалы с 2015 года.
            </p>
          </div>
          
          <div>
            <h4 className="text-travertine font-bold mb-6 uppercase tracking-widest text-sm">Продукция</h4>
            <ul className="space-y-4 text-off-white/60 text-sm">
              <li className="hover:text-travertine transition-colors cursor-pointer">Жидкий травертин</li>
              <li className="hover:text-travertine transition-colors cursor-pointer">EPS декоративные элементы</li>
              <li className="hover:text-travertine transition-colors cursor-pointer">Оконные профили</li>
              <li className="hover:text-travertine transition-colors cursor-pointer">Сухие смеси</li>
            </ul>
          </div>

          <div>
            <h4 className="text-travertine font-bold mb-6 uppercase tracking-widest text-sm">Контакты</h4>
            <ul className="space-y-4 text-off-white/60 text-sm">
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-travertine" />
                +7 705 551 9888
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-travertine" />
                info@mkgroup.kz
              </li>
              <li className="flex items-center gap-3">
                <MapPin size={16} className="text-travertine" />
                Актобе, Казахстан
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-travertine font-bold mb-6 uppercase tracking-widest text-sm">Соцсети</h4>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-anthracite flex items-center justify-center hover:bg-travertine hover:text-brand-black transition-all">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-anthracite flex items-center justify-center hover:bg-travertine hover:text-brand-black transition-all">
                <Phone size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-off-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-off-white/30 text-xs">
          <p>© 2024 MK Group. Все права защищены.</p>
          <div className="flex gap-8">
            <span>Политика конфиденциальности</span>
            <span>Условия использования</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
