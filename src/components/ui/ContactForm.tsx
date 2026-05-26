import React, { useState } from 'react';
import axios from 'axios';

export const ContactForm = () => {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  
  // Состояния для хранения текста из полей формы
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('sending');

    try {
      // Отправляем реальный запрос на наш Serverless-бэкенд Vercel
      await axios.post('/api/contact', { name, email, message });
      
      setStatus('success');
      
      // Очищаем форму после успешной отправки
      setName('');
      setEmail('');
      setMessage('');

      // Через 3 секунды возвращаем кнопке исходный текст "Nachricht senden"
      setTimeout(() => setStatus('idle'), 3000);
    } catch (error) {
      console.error('Ошибка при отправке формы:', error);
      setStatus('error');
      setTimeout(() => setStatus('idle'), 4000);
    }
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
              value={name}
              onChange={(e) => setName(e.target.value)}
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
              value={email}
              onChange={(e) => setEmail(e.target.value)}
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
              value={message}
              onChange={(e) => setMessage(e.target.value)}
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
              {status === 'error' && "❌ Fehler! Повторите"}
            </span>
          </button>
          
        </div>
      </form>
    </div>
  );
};
