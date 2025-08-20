export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12 mt-16">
      <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-4 gap-8">
        {/* Логотип и описание */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-4">OpenEdu</h2>
          <p>Учись онлайн с нами. Лучшие курсы и программы для твоего развития.</p>
        </div>

        {/* Быстрые ссылки */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">Быстрые ссылки</h3>
          <ul className="space-y-2">
            <li><a href="/" className="hover:text-white transition">Главная</a></li>
            <li><a href="/courses" className="hover:text-white transition">Курсы</a></li>
            <li><a href="/programs" className="hover:text-white transition">Программы</a></li>
            <li><a href="/contact" className="hover:text-white transition">Контакты</a></li>
          </ul>
        </div>

        {/* Контакты */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">Контакты</h3>
          <ul className="space-y-2">
            <li>Email: <a href="mailto:info@openedu.ru" className="hover:text-white transition">info@openedu.ru</a></li>
            <li>Телефон: <a href="tel:+79991234567" className="hover:text-white transition">+7 999 123-45-67</a></li>
            <li>Адрес: г. Москва, Россия</li>
          </ul>
        </div>

        {/* Соцсети */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">Мы в соцсетях</h3>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white transition">Facebook</a>
            <a href="#" className="hover:text-white transition">Instagram</a>
            <a href="#" className="hover:text-white transition">VK</a>
            <a href="#" className="hover:text-white transition">Telegram</a>
          </div>
        </div>
      </div>

      {/* Нижняя строка */}
      <div className="border-t border-gray-700 mt-12 pt-6 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} OpenEdu. Все права защищены.
      </div>
    </footer>
  );
}
