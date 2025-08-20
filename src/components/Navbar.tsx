'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold text-blue-600">
          OpenEdu
        </Link>

        {/* Десктоп меню */}
        <nav className="hidden md:flex gap-6 items-center">
          <Link href="/courses" className="hover:text-blue-500 transition">
            Курсы
          </Link>
          <Link href="/programs" className="hover:text-blue-500 transition">
            Программы
          </Link>
          <Link href="/profile" className="hover:text-blue-500 transition">
            Личный кабинет
          </Link>
          <Link href="/contact" className="hover:text-blue-500 transition">
            Контакты
          </Link>
          <Link href="/login" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition">
            Войти
          </Link>
          <Link href="/register" className="border border-blue-500 text-blue-500 px-4 py-2 rounded hover:bg-blue-50 transition">
            Регистрация
          </Link>
        </nav>

        {/* Мобильное меню */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className="focus:outline-none">
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Мобильное меню раскрытие */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-md px-4 py-4 flex flex-col gap-4">
          <Link href="/courses" className="hover:text-blue-500 transition" onClick={() => setIsOpen(false)}>
            Курсы
          </Link>
          <Link href="/programs" className="hover:text-blue-500 transition" onClick={() => setIsOpen(false)}>
            Программы
          </Link>
          <Link href="/profile" className="hover:text-blue-500 transition" onClick={() => setIsOpen(false)}>
            Личный кабинет
          </Link>
          <Link href="/contact" className="hover:text-blue-500 transition" onClick={() => setIsOpen(false)}>
            Контакты
          </Link>
          <Link href="/login" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition" onClick={() => setIsOpen(false)}>
            Войти
          </Link>
          <Link href="/register" className="border border-blue-500 text-blue-500 px-4 py-2 rounded hover:bg-blue-50 transition" onClick={() => setIsOpen(false)}>
            Регистрация
          </Link>
        </div>
      )}
    </header>
  );
}
