// src/data/courses.ts

export interface Course {
  id: number;
  title: string;
  description: string;
  price: string;
  image: string;
  category: string;
  content: string[];
}

export const allCourses: Course[] = [
  {
    id: 1,
    title: "React для начинающих",
    description: "Освойте основы React",
    price: "1990 ₽",
    image: "/images/react-course.jpg",
    category: "Frontend",
    content: [
      "Введение в React",
      "JSX и компоненты",
      "Состояние и события",
      "Пропсы и композиция",
    ],
  },
  {
    id: 2,
    title: "Next.js 13 с TypeScript",
    description: "Современный веб с Next.js",
    price: "2990 ₽",
    image: "/images/nextjs-course.jpg",
    category: "Frontend",
    content: ["App Router", "SSR и SSG", "API Routes", "TypeScript + Next.js"],
  },
  {
    id: 3,
    title: "JavaScript с нуля",
    description: "Полное руководство по JS",
    price: "1590 ₽",
    image: "/images/js-course.jpg",
    category: "Frontend",
    content: ["Переменные и типы", "Функции", "Объекты и массивы", "ES6+ синтаксис"],
  },
  {
    id: 4,
    title: "Python для начинающих",
    description: "Учитесь программировать с Python",
    price: "2490 ₽",
    image: "/images/python-course.jpg",
    category: "Backend",
    content: ["Основы Python", "Условные конструкции", "Циклы", "Работа с файлами"],
  },
  {
    id: 5,
    title: "Django Fullstack",
    description: "Полный курс по Django + React",
    price: "3990 ₽",
    image: "/images/django-course.jpg",
    category: "Fullstack",
    content: ["Django Models", "REST API", "React + Django", "Деплой проекта"],
  },
];
