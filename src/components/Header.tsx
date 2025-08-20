import Link from "next/link";

export default function Header() {
  return (
    <header className="bg-white shadow-md">
      <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
        {/* Логотип */}
        <Link href="/" className="text-2xl font-bold text-blue-600">
          OpenEdu
        </Link>

        {/* Навигация */}
        <nav className="flex gap-6">
          <Link href="/courses" className="hover:text-blue-500">
            Курсы
          </Link>
          <Link href="/programs" className="hover:text-blue-500">
            Программы
          </Link>
          <Link href="/profile" className="hover:text-blue-500">
            Личный кабинет
          </Link>
          <Link href="/contact" className="hover:text-blue-500">
            Контакты
          </Link>
        </nav>
      </div>
    </header>
  );
}
