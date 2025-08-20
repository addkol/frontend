// src/data/programs.ts

export interface Program {
  id: number;
  title: string;
  description: string;
  duration: string;
  image: string;
  modules: string[];
}

export const allPrograms: Program[] = [
  {
    id: 1,
    title: "Frontend Developer",
    description: "Полный курс для фронтенд-разработчика",
    duration: "6 месяцев",
    image: "/images/frontend-program.jpg",
    modules: [
      "HTML & CSS",
      "JavaScript с нуля",
      "React + Redux",
      "Next.js",
    ],
  },
  {
    id: 2,
    title: "Fullstack Developer",
    description: "От фронтенда до бэкенда",
    duration: "9 месяцев",
    image: "/images/fullstack-program.jpg",
    modules: [
      "Frontend: HTML, CSS, JS, React",
      "Backend: Node.js & Express",
      "Базы данных (MongoDB, PostgreSQL)",
      "Деплой и DevOps основы",
    ],
  },
  {
    id: 3,
    title: "JavaScript Expert",
    description: "Углубленный курс по JavaScript",
    duration: "4 месяца",
    image: "/images/js-expert-program.jpg",
    modules: [
      "Современный JavaScript (ES6+)",
      "Асинхронность и промисы",
      "Node.js основы",
      "Архитектура приложений",
    ],
  },
];
