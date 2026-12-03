import { useState, useEffect } from 'react';

function Reviews() {
  // 1. Оголошуємо стан для збереження масиву коментарів (початково - порожній масив)
  const [reviews, setReviews] = useState([]);

  // 2. Стан для відстеження завантаження даних
  const [loading, setLoading] = useState(true);

  // 3. Використовуємо useEffect з порожнім масивом залежностей [],
  // щоб запит виконався РІВНО ОДИН РАЗ при завантаженні сторінки
  useEffect(() => {
    // Варіант №24 -> підставляємо 24 у URL запиту
    fetch('https://jsonplaceholder.typicode.com/posts/24/comments')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Не вдалося отримати дані');
        }
        return response.json(); // Перетворюємо відповідь у JSON
      })
      .then((data) => {
        setReviews(data); // Записуємо отримані коментарі у стан
        setLoading(false); // Вимикаємо індикатор завантаження
      })
      .catch((error) => {
        console.error('Помилка завантаження відгуків:', error);
        setLoading(false);
      });
  }, []);

  return (
    <section className="bg-white p-6 rounded-2xl shadow-md border border-slate-100 col-span-full hover:shadow-xl transition-shadow duration-300">
      <h2 className="text-2xl font-bold text-slate-800 mb-4 border-b-2 border-slate-100 pb-2 flex items-center gap-2">
        💬 Employer Reviews (Post #24)
      </h2>

      {/* Якщо дані ще завантажуються */}
      {loading ? (
        <p className="text-slate-500 text-sm animate-pulse">Завантаження відгуків...</p>
      ) : (
        /* Рендеримо сітку з відгуками */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="p-4 bg-slate-50 rounded-xl border border-slate-200 flex flex-col justify-between"
            >
              <div>
                <h3 className="font-bold text-slate-800 text-base capitalize mb-1">
                  {review.name}
                </h3>
                <p className="text-xs text-sky-600 font-medium mb-3">
                  Author: <a href={`mailto:${review.email}`} className="underline">{review.email}</a>
                </p>
                <p className="text-sm text-slate-600 leading-relaxed italic">
                  "{review.body}"
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default Reviews;