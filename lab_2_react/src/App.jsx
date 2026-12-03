import { useState, useEffect } from 'react';
import Header from './components/Header';
import About from './components/About';
import Skills from './components/Skills';
import Education from './components/Education';
import Footer from './components/Footer';
import Reviews from './components/Reviews';
import ContactForm from './components/ContactForm';

function App() {
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    const hours = new Date().getHours();
    if (hours >= 7 && hours < 21) {
      setTheme('light');
    } else {
      setTheme('dark');
    }
  }, []);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  const themeClasses = theme === 'dark'
    ? 'bg-slate-900 text-white'
    : 'bg-slate-50 text-slate-900';

  return (
    <div className={`min-h-screen flex flex-col font-sans transition-colors duration-300 relative ${themeClasses}`}>
      <div className="absolute top-4 right-4 z-40">
        <button
          onClick={toggleTheme}
          className="bg-sky-500 hover:bg-sky-600 text-white font-semibold text-xs px-3 py-2 rounded-lg shadow-md transition-all"
        >
          {theme === 'light' ? '🌙 Dark Mode' : '☀️ Light Mode'}
        </button>
      </div>

      <Header />

      <main className="max-w-5xl mx-auto px-4 py-8 flex-grow w-full grid grid-cols-1 md:grid-cols-3 gap-6">
        <About />
        <Skills />
        <Education />
        <Reviews />
      </main>

      <Footer />
      <ContactForm />
    </div>
  );
}

export default App;