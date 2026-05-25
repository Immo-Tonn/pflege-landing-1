import React, { useState } from 'react';

export const ContactForm = () => {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('sending');
    setTimeout(() => setStatus('success'), 1500);
  };

  return (
    /* Увеличили max-w до 560px для солидности */
    <div className="w-full max-w-[560px] mx-auto lg:mx-0">
      <form 
        onSubmit={handleSubmit} 
        /* p-10 md:p-12 — чуть больше воздуха внутри при расширении */
        className="bg-white p-10 md:p-12 rounded-2xl border border-[#4a5d4a]/25 relative 
                   shadow-[0_-25px_50px_rgba(74,55,40,0.12),0_10px_20px_rgba(74,55,40,0.06)]"
      >
        <div className="space-y-6">
          
          {/* Поле Имя */}
          <div>
            <label className="block text-sm font-bold text-[#4a5d4a] mb-2">
              Name
            </label>
            <input 
              type="text" 
              required
              className="w-full px-6 py-4 rounded-2xl border border-[#4a5d4a]/35 focus:border-[#4a5d4a] focus:ring-4 focus:ring-[#4a5d4a]/5 outline-none transition-all placeholder:text-[#4a5d4a]/30 text-[#4a5d4a] bg-white shadow-sm"
              placeholder="Ihr Name"
            />
          </div>
          
          {/* Поле E-Mail */}
          <div>
            <label className="block text-sm font-bold text-[#4a5d4a] mb-2">
              E-Mail
            </label>
            <input 
              type="email" 
              required
              className="w-full px-6 py-4 rounded-2xl border border-[#4a5d4a]/35 focus:border-[#4a5d4a] focus:ring-4 focus:ring-[#4a5d4a]/5 outline-none transition-all placeholder:text-[#4a5d4a]/30 text-[#4a5d4a] bg-white shadow-sm"
              placeholder="ihre@mail.de"
            />
          </div>

          {/* Поле Сообщение */}
          <div>
            <label className="block text-sm font-bold text-[#4a5d4a] mb-2">
              Nachricht
            </label>
            <textarea 
              rows={5} 
              required
              className="w-full px-6 py-5 rounded-2xl border border-[#4a5d4a]/35 focus:border-[#4a5d4a] focus:ring-4 focus:ring-[#4a5d4a]/5 outline-none transition-all placeholder:text-[#4a5d4a]/30 text-[#4a5d4a] bg-white shadow-sm resize-none"
              placeholder="Wie kann ich Ihnen helfen?"
            ></textarea>
          </div>

          {/* Кнопка */}
          <button 
            type="submit" 
            disabled={status === 'sending'}
            className="w-full flex justify-center items-center gap-3 bg-secondary text-white font-bold py-5 px-10 rounded-2xl transition-all duration-300 shadow-lg h-[65px] disabled:opacity-50
                       hover:bg-[#4a5d4a] 
                       hover:shadow-[0_10px_30px_rgba(74,55,40,0.4)]
                       hover:scale-[1.02] active:scale-95"
          >
            <span className="text-white text-lg font-extrabold uppercase tracking-tight">
              {status === 'idle' && "Nachricht senden"}
              {status === 'sending' && "Wird gesendet..."}
              {status === 'success' && "✓ Gesendet!"}
            </span>
          </button>
          
        </div>
      </form>
    </div>
  );
};
