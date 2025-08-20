import { notFound } from "next/navigation";
import Card from "../../../components/Card";
import { allCourses } from "../../../data/courses";

export default function CoursePage({ params }: { params: { id: string } }) {
  const course = allCourses.find(c => c.id === Number(params.id));

  if (!course) {
    notFound();
  }

  return (
    <div className="max-w-5xl mx-auto py-16 px-4">
      <div className="grid md:grid-cols-2 gap-10">
        {/* Картинка */}
        <img
          src={course!.image}
          alt={course!.title}
          className="w-full h-64 object-cover rounded-lg shadow"
        />

        {/* Информация */}
        <div>
          <h1 className="text-3xl font-bold mb-4">{course!.title}</h1>
          <p className="text-gray-600 mb-4">{course!.description}</p>
          <p className="text-lg font-semibold text-blue-600 mb-6">
            {course!.price}
          </p>
          <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition">
            Записаться
          </button>
        </div>
      </div>

      {/* Программа курса */}
      <div className="mt-16">
        <h2 className="text-2xl font-bold mb-6">Программа курса</h2>
        <div className="grid gap-4">
          {course!.content.map((topic, idx) => (
            <Card key={idx} className="border-l-4 border-blue-600">
              {topic}
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
