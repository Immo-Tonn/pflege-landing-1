import happyImg from '../../assets/happy-seniors.jpg';

export const HappySeniors = () => {
  return (
    <section className="relative h-[750px] overflow-hidden">
      
      <img 
        src={happyImg} 
        alt="Glückliche Senioren" 
        className="absolute inset-x-0 -top-[50px] w-full h-[calc(100%+50px)] object-cover object-top scale-105"
      />
      
      {/* Затемнение */}
      <div className="absolute inset-0 bg-[#4A3728]/50"></div>
      
      {/* Контент */}
      <div className="relative z-10 flex flex-col justify-between h-full px-6 md:px-12 py-16">
        
        {/* Заголовок сверху слева */}
        <div className="max-w-3xl text-left">
          <h2 className="text-3xl md:text-5xl font-bold text-white leading-tight drop-shadow-lg -translate-y-[50px]">
             <br />Gemeinsam statt einsam – <br />  <br />
            für mehr Lebensqualität im Alter
          </h2>
        </div>

        {/* Кнопка снизу */}
        <div className="translate-x-[140px] -translate-y-[350px]">
          <a 
            href="#contact" 
            className="inline-block bg-secondary text-white px-10 py-4 rounded-full font-bold text-lg 
                       transition-all duration-300 shadow-lg
                       hover:bg-[#4a5d4a] 
                       hover:shadow-[0_10px_30px_rgba(74,55,40,0.6)]
                       hover:scale-105 active:scale-95"
          >
            Jetzt Kontakt aufnehmen
          </a>
        </div>

      </div>
    </section>
  );
};
