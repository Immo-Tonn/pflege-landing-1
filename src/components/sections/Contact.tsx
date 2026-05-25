import { ContactForm } from '../ui/ContactForm';
import { Mail, Phone } from 'lucide-react';

export const Contact = () => {
  return (
    <section className="py-24 bg-white" id="contact">
      {/* px-[55px] — железно держит 55px и слева (для текста), и справа (для формы).
          max-w-7xl — ограничивает максимальную ширину на огромных мониторах.
      */}
      <div className="max-w-7xl mx-auto px-[55px]">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          
          {/* Левая колонка: Текст и иконки */}
          <div className="space-y-10">
            <div>
              <h2 className="text-4xl font-bold text-[#4a5d4a] mb-6">Kontakt</h2>
              <p className="text-[#4a5d4a]/70 text-lg leading-relaxed">
                Haben Sie Fragen oder möchten Sie ein unverbindliches Erstgespräch vereinbaren? 
                Ich freue mich auf Ihre Nachricht.
              </p>
            </div>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-[#FDF8F5] p-3 rounded-xl border border-[#4a5d4a]/40 text-secondary">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="font-bold text-[#4a5d4a]">Telefon</p>
                  <p className="text-[#4a5d4a]/70">+49 123 4567890</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="bg-[#FDF8F5] p-3 rounded-xl border border-[#4a5d4a]/40 text-secondary">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="font-bold text-[#4a5d4a]">E-Mail</p>
                  <p className="text-[#4a5d4a]/70">info@beliaeva-begleitung.de</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Правая колонка: Форма. 
              lg:justify-end прижимает её вправо на десктопе, 
              но px-[55px] выше не даст ей подойти к краю ближе чем на 55px.
          */}
          <div className="w-full flex justify-center lg:justify-end">
            <ContactForm />
          </div>

        </div>
      </div>
    </section>
  );
};
