import React from 'react';
import { Mail, Phone, Heart, Facebook } from 'lucide-react';
import { Link } from 'react-router-dom'; // Добавили импорт для переходов

const WhatsAppIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 1 1-7.6-11.7 8.38 8.38 0 0 1 3.8.9L21 3l-1.5 5.5Z" />
  </svg>
);

export const Footer = () => {
  return (
    <footer className="relative bg-[#FDF8F5]">
      
      <div className="h-[1px] w-full bg-[#4a5d4a]/10"></div>

      <div className="max-w-7xl mx-auto px-[55px] pt-12 pb-6"> 
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10 items-start">
          
          {/* КОЛОНКА 1: ЛОГОТИП */}
          <div className="flex flex-col flex-shrink-0">
            <span className="text-xl font-extrabold text-[#4a5d4a] tracking-tight leading-none uppercase">
              OLGA BELIAEVA
            </span>
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#4a5d4a]/60 font-bold mt-2">
              Alltagsbegleitung
            </span>
          </div>

          {/* КОЛОНКА 2: КОНТАКТЫ (Центр) */}
          <div className="flex flex-col items-center text-center">
            <ul className="flex flex-col gap-4 text-[#4a5d4a]"> 
              <li className="flex items-center justify-center gap-2 group cursor-pointer">
                <Phone size={20} className="text-[#4a5d4a]/40 group-hover:text-[#4a5d4a] transition-colors" />
                <span className="text-lg font-bold hover:opacity-70 transition-opacity">
                  +49 123 456789
                </span>
              </li>
              <li className="flex items-center justify-center gap-2 group cursor-pointer">
                <Mail size={20} className="text-[#4a5d4a]/40 group-hover:text-[#4a5d4a] transition-colors" />
                <span className="text-lg font-bold hover:opacity-70 transition-opacity">
                  info@beliaeva-begleitung.de
                </span>
              </li>
            </ul>

            <div className="flex gap-4 mt-8">
              <a href="https://wa.me/49123456789" target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-full bg-[#4a5d4a] text-[#FDF8F5] hover:bg-[#4a5d4a]/80 transition-all shadow-sm">
                <WhatsAppIcon size={20} />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="p-2.5 rounded-full bg-[#4a5d4a] text-[#FDF8F5] hover:bg-[#4a5d4a]/80 transition-all shadow-sm">
                <Facebook size={20} />
              </a>
            </div>
          </div>

     {/* КОЛОНКА 3: ССЫЛКИ */}
          <div className="flex justify-center md:justify-end w-full">
            {/* items-start выравнивает текст по левому краю, чтобы буквы стояли друг под другом */}
            <div className="flex flex-col items-start gap-3 text-base font-bold text-[#4a5d4a]/70">
              <Link 
                to="/impressum" 
                className="hover:text-[#4a5d4a] transition-all border-b border-transparent hover:border-[#4a5d4a]/30"
              >
                Impressum
              </Link>
              <Link 
                to="/datenschutz" 
                className="hover:text-[#4a5d4a] transition-all border-b border-transparent hover:border-[#4a5d4a]/30"
              >
                Datenschutz
              </Link>
            </div>
          </div>
        </div>

        {/* НИЖНИЙ КОПИРАЙТ */}
        <div className="border-t border-[#4a5d4a]/10 pt-6 text-[11px] font-bold text-[#4a5d4a]/60 uppercase tracking-widest text-center">
          <p className="flex items-center justify-center gap-2">
            © {new Date().getFullYear()} Olga Beliaeva 
            <span className="mx-1 opacity-30">|</span> 
            Mit <Heart size={10} className="fill-[#4a5d4a]/40 text-[#4a5d4a]/40" /> gemacht
          </p>
        </div>
      </div>
    </footer>
  );
};
