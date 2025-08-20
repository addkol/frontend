'use client'

import { useState } from "react";
import Link from "next/link";
import Card from "../../components/Card";
import { allCourses } from "../../data/courses";

export default function CoursesPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Все");

  const filteredCourses = allCourses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = category === "Все" || course.category === category;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="max-w-7xl mx-auto py-16 px-4">
      <h1 className="text-3xl font-bold mb-8">Все курсы</h1>

      {/* Фильтры */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-10">
        <input
          type="text"
          placeholder="Поиск по курсам..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="border px-4 py-2 rounded w-full md:w-1/3"
        />

        <select
          value={category}
          onChange={e => setCategory(e.target.value)}
          className="border px-4 py-2 rounded"
        >
          <option value="Все">Все категории</option>
          <option value="Frontend">Frontend</option>
          <option value="Backend">Backend</option>
          <option value="Fullstack">Fullstack</option>
        </select>
      </div>

      {/* Список курсов */}
      {filteredCourses.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-3">
          {filteredCourses.map(course => (
            <Link key={course.id} href={`/course/${course.id}`}>
              <Card className="cursor-pointer hover:shadow-xl transition">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-40 object-cover rounded mb-4"
                />
                <h3 className="text-xl font-bold mb-2">{course.title}</h3>
                <p className="text-gray-600 mb-2">{course.description}</p>
                <p className="font-semibold">{course.price}</p>
              </Card>
            </Link>
          ))}
        </div>
      ) : (
        <p className="text-gray-600">Курсы не найдены.</p>
      )}
    </div>
  );
}
