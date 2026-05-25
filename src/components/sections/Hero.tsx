import React from 'react';
import heroImg from '../../assets/hero-betreuung.jpeg';
import { MapPin } from 'lucide-react';

export const Hero = () => {
  return (
    <section className="relative bg-bgBase pt-20 pb-16 lg:pt-32 lg:pb-40 overflow-hidden" id="home">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between relative z-10 px-[55px] gap-12 lg:gap-8">
        
        {/* ЛЕВАЯ ПОЛОВИНА: Текст */}
        <div className="w-full lg:w-[55%] flex flex-col items-center lg:items-start text-center lg:text-left">
          <div className="max-w-xl">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary leading-tight">
              Unterstützung, <br /> 
              <span className="text-secondary text-[0.85em] block mt-2 font-semibold">
                die von Herzen kommt
              </span>
            </h1>
            
            <div className="mt-6 space-y-4">
              <p className="text-lg text-primary/80">
                Herzliche Alltagsbegleitung für Senioren in Hennef und Umgebung.
              </p>
              
              <div className="flex items-center justify-center lg:justify-start gap-2 pt-6">
                <MapPin size={30} className="text-secondary" />
                <a 
                  href="https://www.google.com/maps/search/?api=1&query=Frankfurter+Str.+12,+53773+Hennef" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary font-bold underline decoration-primary/40 decoration-2 underline-offset-4 hover:text-secondary hover:decoration-secondary transition-all"
                >
                  Auf der Karte ansehen
                </a>
              </div>
            </div>

            {/* Кнопка Kostenlose Beratung — ВЕРНУЛ hover:bg-[#4a5d4a] */}
            <div className="mt-16">
              <a 
                href="#contact" 
                className="inline-block bg-secondary text-white px-10 py-4 rounded-full font-bold text-lg 
                           transition-all duration-300 shadow-lg
                           hover:bg-[#4a5d4a] hover:shadow-coffee-hover
                           hover:scale-105 active:scale-95"
              >
                Kostenlose Beratung
              </a>
            </div>
          </div>
        </div>

        {/* ПРАВАЯ ПОЛОВИНА: Фотография */}
        <div className="w-full lg:w-[45%] flex justify-center lg:justify-end mt-12 lg:mt-0">
          <div className="relative group max-w-lg w-full lg:mr-[-16px]">
            <div className="absolute -bottom-4 -right-4 w-full h-full bg-primary/20 rounded-2xl 
                           transition-all duration-500 group-hover:bg-primary/30 -z-10">
            </div>
            
            <img 
              src={heroImg} 
              alt="Olga Beliaeva" 
              className="relative rounded-2xl w-full h-auto max-h-[500px] object-contain 
                         border-coffeeLight border-4
                         shadow-coffee transition-shadow duration-500 
                         hover:shadow-coffee-hover" 
            />
          </div>
        </div>
      </div>
    </section>
  );
};
