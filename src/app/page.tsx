// src/app/page.tsx
import Link from "next/link";
import Card from "../components/Card";
import ProgramsSection from "../components/ProgramsSection";

export default function Home() {
  const featuredCourses = [
    { id: 1, title: "React для начинающих", description: "Освойте основы React", price: "1990 ₽", image: "/images/react-course.jpg" },
    { id: 2, title: "Next.js 13 с TypeScript", description: "Современный веб с Next.js", price: "2990 ₽", image: "/images/nextjs-course.jpg" },
    { id: 3, title: "JavaScript с нуля", description: "Полное руководство по JS", price: "1590 ₽", image: "/images/js-course.jpg" },
  ];

  const programs = [
    { id: 1, title: "Frontend Developer", description: "Полный курс для фронтенд-разработчика", duration: "6 месяцев" },
    { id: 2, title: "Fullstack Developer", description: "От фронтенда до бэкенда", duration: "9 месяцев" },
    { id: 3, title: "JavaScript Expert", description: "Углубленный курс по JavaScript", duration: "4 месяца" },
  ];

  return (
    <div className="max-w-7xl mx-auto py-12 px-4">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg p-16 mb-20 overflow-hidden">
        <h1 className="text-5xl font-extrabold mb-6 leading-tight">
          Учись онлайн <br /> с OpenEdu
        </h1>
        <p className="text-lg mb-8 max-w-xl">
          Топовые курсы и программы для развития в IT и digital-профессиях. Присоединяйся к тысячам студентов.
        </p>
        <Link
          href="/courses"
          className="bg-white text-blue-700 px-8 py-3 rounded font-semibold hover:bg-gray-100 transition"
        >
          Смотреть курсы
        </Link>

        {/* Декоративный круг */}
        <div className="absolute right-0 top-0 w-80 h-80 bg-indigo-400 opacity-20 rounded-full translate-x-1/3 -translate-y-1/3"></div>
      </section>

      {/* Рекомендованные курсы */}
      <section className="mb-20">
        <h2 className="text-3xl font-bold mb-8">Популярные курсы</h2>
        <div className="grid gap-8 md:grid-cols-3">
          {featuredCourses.map((course) => (
            <Link key={course.id} href={`/course/${course.id}`}>
              <Card className="cursor-pointer hover:shadow-2xl transition">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-48 object-cover rounded mb-4"
                />
                <h3 className="text-xl font-bold mb-2">{course.title}</h3>
                <p className="text-gray-600 mb-3">{course.description}</p>
                <p className="font-semibold text-blue-600">{course.price}</p>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* Программы */}
      <ProgramsSection programs={programs} />

      {/* Почему выбирают нас */}
      <section className="bg-gray-100 rounded-lg p-12 mb-20 text-center">
        <h2 className="text-3xl font-bold mb-8">Почему выбирают нас?</h2>
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="w-16 h-16 mx-auto mb-4 bg-blue-600 text-white flex items-center justify-center rounded-full">
              🎓
            </div>
            <h3 className="font-bold mb-2">Сильные преподаватели</h3>
            <p className="text-gray-600">Эксперты из ведущих IT-компаний.</p>
          </div>
          <div>
            <div className="w-16 h-16 mx-auto mb-4 bg-blue-600 text-white flex items-center justify-center rounded-full">
              💻
            </div>
            <h3 className="font-bold mb-2">Современные курсы</h3>
            <p className="text-gray-600">Материалы обновляются под рынок.</p>
          </div>
          <div>
            <div className="w-16 h-16 mx-auto mb-4 bg-blue-600 text-white flex items-center justify-center rounded-full">
              🌍
            </div>
            <h3 className="font-bold mb-2">Сообщество</h3>
            <p className="text-gray-600">Поддержка студентов и наставников.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
