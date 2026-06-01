import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Header } from './components/layout/Header';
import { Hero } from './components/sections/Hero';
import { Services } from './components/sections/Services';
import { About } from './components/sections/About';
import { HappySeniors } from './components/sections/HappySeniors';
import { Contact } from './components/sections/Contact';
import { Footer } from './components/layout/footer';
// Импортируем ваши новые страницы
import { Impressum } from './components/pages/Impressum';
import { Datenschutz } from './components/pages/Datenschutz';

// Компонент, чтобы при переходе на новую страницу она всегда открывалась сверху
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

// Собираем все секции главной страницы в один компонент
const HomePage = () => (
  <>
    <Hero />
    <Services />
    <About />
    <HappySeniors />
    <Contact />
  </>
);

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen bg-brandWarm flex flex-col font-sans">
        <Header />
        
        <main className="flex-grow pt-20">
          <Routes>
            {/* Главная страница */}
            <Route path="/" element={<HomePage />} />
            
            {/* Юридические страницы */}
            <Route path="/impressum" element={<Impressum />} />
            <Route path="/datenschutz" element={<Datenschutz />} />
          </Routes>
        </main>

        <Footer /> 
      </div>
    </Router>
  );
}

export default App;
