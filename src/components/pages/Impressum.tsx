import React from 'react';

export const Impressum = () => {
  return (
    <main className="bg-[#4a5d4a] min-h-screen pt-32 pb-20 text-[#FDF8F5]">
      {/* max-w-7xl и px-6 lg:px-12 — это в точности те же настройки, что в вашем Header.tsx */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        
        {/* Адаптивный заголовок */}
        <h1 className="text-4xl font-extrabold text-white mb-12 uppercase tracking-tight 
                       max-[595px]:text-2xl max-[400px]:text-xl transition-all">
          Impressum
        </h1>
        
        <div className="space-y-10 text-[#FDF8F5]/80 leading-relaxed text-lg max-w-4xl">
          <section>
            <h2 className="text-xl font-bold text-secondary mb-4 uppercase tracking-wider">
              Angaben gemäß § 5 TMG
            </h2>
            <div className="space-y-1">
              <p className="font-bold text-white text-xl uppercase tracking-tight">Olga Beliaeva</p>
              <p>Alltagsbegleitung</p>
              <p>Frankfurter Str. 12</p>
              <p>53773 Hennef</p>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-bold text-secondary mb-4 uppercase tracking-wider">
              Kontakt
            </h2>
            <div className="space-y-1">
              <p><span className="opacity-60">Telefon:</span> +49 123 456789</p>
              <p><span className="opacity-60">E-Mail:</span> info@beliaeva-begleitung.de</p>
            </div>
          </section>

          <section>
            <h2 className="text-xl font-bold text-secondary mb-4 uppercase tracking-wider">
              Redaktionell verantwortlich
            </h2>
            <div className="space-y-1">
              <p className="text-white font-medium">Olga Beliaeva</p>
              <p>Frankfurter Str. 12</p>
              <p>53773 Hennef</p>
            </div>
          </section>

          {/* Секция с арбитражем */}
          <section className="pt-8 border-t border-white/10 text-sm italic">
            <h2 className="text-xl font-bold text-secondary mb-4 uppercase tracking-wider not-italic">
              Verbraucher­streit­beilegung
            </h2>
            <p className="mb-4">
              Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit: 
              <a href="https://ec.europa.eu/consumers/odr/" target="_blank" rel="noopener noreferrer" className="text-secondary font-bold hover:underline ml-1">
                https://ec.europa.eu/consumers/odr/
              </a>.
            </p>
            <p>
              Ich bin nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer 
              Verbraucherschlichtungsstelle teilzunehmen.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
};