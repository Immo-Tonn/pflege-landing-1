import { useState } from 'react';
import { Phone } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate, useLocation } from 'react-router-dom';

export const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { name: 'Home', href: '/' },
    { name: 'Leistungen', href: '/#services' },
    { name: 'Über mich', href: '/#about' },
  ];

  // Функция для плавного скролла, если мы уже на главной, или перехода на главную
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('/#')) {
      const id = href.replace('/#', '');
      if (location.pathname === '/') {
        e.preventDefault();
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }
    }
    setIsOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 bg-white shadow-md z-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 h-20 flex items-center justify-between">
        
        {/* ЛОГОТИП — Теперь это ссылка на главную */}
        <Link 
          to="/" 
          className="relative flex flex-col flex-shrink-0 min-w-[200px] cursor-pointer group"
        >
          <span className="text-xl font-extrabold text-primary tracking-tight leading-none group-hover:text-[#4a5d4a] transition-colors">
            OLGA BELIAEVA
          </span>
          <span className="absolute top-7 left-0 text-[11px] uppercase tracking-[0.2em] text-[#4a5d4a] font-bold">
            Alltagsbegleitung
          </span>
        </Link>

        {/* ДЕСКТОПНОЕ МЕНЮ */}
        <nav className="hidden min-[926px]:flex flex-1 items-center justify-evenly px-8">
          {menuItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className="text-xl font-bold text-[#4a5d4a] transition-all duration-300 hover:text-primary hover:scale-105"
            >
              {item.name}
            </a>
          ))}
        </nav>

        {/* КНОПКА КОНТАКТА */}
        <div className="hidden min-[926px]:block flex-shrink-0 min-w-[150px] text-right">
          <a
            href="/#contact"
            onClick={(e) => handleNavClick(e, '/#contact')}
            className="inline-flex bg-primary text-white px-6 py-2.5 rounded-full font-bold items-center gap-2 
                       hover:bg-[#4a5d4a] transition-all duration-300 shadow-md active:scale-95"
          >
            <Phone size={18} />
            <span>Kontakt</span>
          </a>
        </div>

        {/* КНОПКА-БУРГЕР */}
        <button 
          className="min-[926px]:hidden p-2 text-primary focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? (
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          ) : (
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
          )}
        </button>
      </div>

      {/* МОБИЛЬНОЕ МЕНЮ */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="min-[926px]:hidden absolute top-[80px] right-0 bg-white 
                       w-fit min-w-[150px] rounded-none shadow-2xl border-l border-b border-gray-100 
                       z-50 flex flex-col p-8 gap-6 text-right"
          >
            {menuItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="text-lg font-bold text-[#4a5d4a] border-b border-gray-50 pb-2 
                           active:text-primary transition-colors hover:text-primary"
              >
                {item.name}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
