import { Heart, Home, CalendarCheck, Coffee } from 'lucide-react';

const services = [
  {
    title: "Alltagsbegleitung",
    desc: "Unterstützung bei Einkäufen, Arztbesuchen oder Spaziergängen.",
    icon: <Heart className="w-10 h-10 text-[#4a5d4a]" />
  },
  {
    title: "Haushaltshilfe",
    desc: "Leichte Reinigung, Kochen und Organisation des Haushalts.",
    icon: <Home className="w-10 h-10 text-[#4a5d4a]" />
  },
  {
    title: "Terminkoordination",
    desc: "Hilfe bei der Planung von Terminen und Begleitung vor Ort.",
    icon: <CalendarCheck className="w-10 h-10 text-[#4a5d4a]" />
  },
  {
    title: "Gesellschaft",
    desc: "Gemeinsames Vorlesen, Gespräche und einfach eine gute Zeit.",
    icon: <Coffee className="w-10 h-10 text-[#4a5d4a]" />
  }
];

export const Services = () => {
  return (
    <section className="py-20 bg-white" id="services">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary">Meine Leistungen</h2>
          <div className="w-20 h-1 bg-secondary mx-auto mt-4"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="p-8 bg-bgBase rounded-2xl transition-all duration-300 
                         /* ТЕПЕРЬ ОЛИВКОВАЯ РАМКА ВИДНА ВСЕГДА */
                         border border-[#4a5d4a]/40 
                         
                         /* ПРИ НАВЕДЕНИИ: рамка ярче + ваша кофейная тень */
                         hover:border-[#4a5d4a]
                         hover:shadow-[0_15px_35px_rgba(74,55,40,0.15)] 
                         group cursor-default"
            >
              <div className="mb-6 transform group-hover:scale-110 group-hover:rotate-3 transition duration-300">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-primary mb-3">
                {service.title}
              </h3>
              <p className="text-primary/70 leading-relaxed">
                {service.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
