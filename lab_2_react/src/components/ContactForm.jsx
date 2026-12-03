import { useState, useEffect } from 'react';

function ContactForm() {
  // 1. Стан для контролю відображення модального вікна (початково приховане)
  const [isOpen, setIsOpen] = useState(false);

  // 2. useEffect із setTimeout для відкриття вікна через 1 хвилину (60000 мс)
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 60000); // 60 000 мс = 1 хвилина

    // Очищення таймера при розмонтуванні компонента
    return () => clearTimeout(timer);
  }, []);

  // Якщо isOpen === false, компонент нічого не рендерить
  if (!isOpen) return null;

  return (
    /* Оверлей модального вікна */
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-white p-6 rounded-2xl shadow-2xl max-w-md w-full relative border border-slate-100">

        {/* Кнопка закриття */}
        <button
          onClick={() => setIsOpen(false)}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 font-bold text-lg"
          aria-label="Close modal"
        >
          ✕
        </button>

        <h2 className="text-2xl font-bold text-slate-800 mb-4 border-b pb-2">
          Ззворотний зв'язок
        </h2>

        {/* Форма, що надсилає дані на Formspree */}
        <form
          action="https://formspree.io/f/ВАШ_ЕНДПОЙНТ"
          method="POST"
          className="flex flex-col gap-3"
        >
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Ім'я</label>
            <input
              type="text"
              name="name"
              required
              placeholder="Ваше ім'я"
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Email</label>
            <input
              type="email"
              name="email"
              required
              placeholder="name@example.com"
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Номер телефону</label>
            <input
              type="tel"
              name="phone"
              required
              placeholder="+380..."
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Повідомлення</label>
            <textarea
              name="message"
              rows="3"
              required
              placeholder="Напишіть своє повідомлення..."
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500"
            ></textarea>
          </div>

          <button
            type="submit"
            className="bg-sky-500 hover:bg-sky-600 text-white font-semibold py-2 rounded-lg transition-colors mt-2"
          >
            Надіслати
          </button>
        </form>
      </div>
    </div>
  );
}

export default ContactForm;