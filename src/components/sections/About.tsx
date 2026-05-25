import handsImg from '../../assets/about-hands.png';

export const About = () => {
  return (
    <section className="py-20 bg-bgBase" id="about">
      {/* px-10 гарантирует, что даже выступающая подложка не прижмется к краю экрана */}
      <div className="max-w-7xl mx-auto px-10 flex flex-col md:flex-row items-center gap-16">
        
        {/* Фотография */}
        <div className="w-full md:w-1/2">
          {/* mx-auto центрирует всю конструкцию (фото + подложка) на мобильных */}
          <div className="relative group max-w-[450px] mx-auto md:mx-0">
            
            {/* ----- ДЕКОРАТИВНАЯ ПОДЛОЖКА (ЗАКРЕПЛЕНА) ----- */}
            <div className="absolute -inset-4 bg-primary/20 rounded-2xl 
                            transform -rotate-3 
                            group-hover:-rotate-3 
                            transition-all duration-500 group-hover:bg-primary/30">
            </div>
            
            {/* Фотография */}
            <img 
              src={handsImg} 
              alt="Vertrauen und Fürsorge" 
              /* h-auto для мобильных (равномерное сжатие), md:h-[400px] для десктопа (как было у вас) */
              className="relative rounded-2xl w-full object-cover h-auto md:h-[400px] 
                         border-[#C0B4AB] border-4
                         shadow-[0_20px_45px_-10px_rgba(74,55,40,0.4)] 
                         transition-shadow duration-500 hover:shadow-[0_25px_50px_0_rgba(74,55,40,0.6)]"
            />
          </div>
        </div>

        {/* Текст */}
        <div className="w-full md:w-1/2">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">
            Betreuung ist Vertrauenssache
          </h2>
          <div className="space-y-6">
            <p className="text-primary/90 text-lg leading-relaxed">
              Mein Name ist <strong className="text-primary">Olga Beliaeva</strong>. Ich unterstütze Senioren und Menschen, 
              die Hilfe im Alltag benötigen, um so lange wie möglich selbstbestimmt 
              in den eigenen vier Wänden zu leben.
            </p>
            <p className="text-primary/90 text-lg leading-relaxed border-l-4 border-secondary/40 pl-6 italic">
              Mit viel Geduld, Empathie und Professionalität sorge ich dafür, 
              dass der Alltag nicht nur bewältigt wird, sondern auch wieder Freude bereitet.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
