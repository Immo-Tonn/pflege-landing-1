import React from 'react';

export const Datenschutz = () => {
  return (
    <main className="bg-[#4a5d4a] min-h-screen pt-32 pb-20 text-[#FDF8F5]">
      <div className="max-w-4xl mx-auto px-[55px]">
        {/* Адаптивный заголовок */}
        <h1 className="text-4xl font-extrabold text-white mb-12 uppercase tracking-tight 
                       max-[595px]:text-2xl max-[400px]:text-xl transition-all">
          Datenschutzerklärung
        </h1>

        <div className="space-y-12 text-[#FDF8F5]/80 leading-relaxed">
          <section>
            <h2 className="text-2xl font-bold text-secondary mb-4">1. Datenschutz auf einen Blick</h2>
            <p>
              Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren personenbezogenen Daten passiert, 
              wenn Sie diese Website besuchen.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-secondary mb-4">2. Verantwortliche Stelle</h2>
            {/* Светлая полупрозрачная плашка для контактов */}
            <div className="bg-white/5 p-6 rounded-2xl border border-white/10 shadow-sm">
              <p className="font-bold text-white uppercase tracking-wider">Olga Beliaeva</p>
              <p>Frankfurter Str. 12</p>
              <p>53773 Hennef</p>
              <p className="mt-2 text-secondary font-bold">info@beliaeva-begleitung.de</p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-secondary mb-4">3. Datenerfassung auf этой Website</h2>
            <h3 className="text-lg font-bold text-white mt-4 mb-2">Kontaktformular</h3>
            <p>
              Wenn Sie mir per Kontaktformular Anfragen zukommen lassen, werden Ihre Angaben aus dem Anfrageformular 
              inklusive der von Ihnen dort angegebenen Kontaktdaten zwecks Bearbeitung der Anfrage и für den Fall von 
              Anschlussfragen bei mir gespeichert. Diese Daten gebe ich nicht ohne Ihre Einwilligung weiter.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-secondary mb-4">4. Ihre Rechte</h2>
            <p>
              Sie haben jederzeit das Recht, unentgeltlich Auskunft über Herkunft, Empfänger и Zweck Ihrer gespeicherten 
              personenbezogenen Daten zu erhalten. Sie haben außerdem ein Recht, die Berichtigung oder Löschung dieser Daten zu verlangen.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
};
