import { notFound } from "next/navigation";
import Card from "../../../components/Card";
import { allPrograms } from "../../../data/programs";

export default function ProgramPage({ params }: { params: { id: string } }) {
  const program = allPrograms.find(p => p.id === Number(params.id));

  if (!program) {
    notFound();
  }

  return (
    <div className="max-w-5xl mx-auto py-16 px-4">
      <div className="grid md:grid-cols-2 gap-10">
        {/* Картинка */}
        <img
          src={program!.image}
          alt={program!.title}
          className="w-full h-64 object-cover rounded-lg shadow"
        />

        {/* Информация */}
        <div>
          <h1 className="text-3xl font-bold mb-4">{program!.title}</h1>
          <p className="text-gray-600 mb-4">{program!.description}</p>
          <p className="text-lg font-semibold text-blue-600 mb-6">
            {program!.duration}
          </p>
          <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition">
            Записаться
          </button>
        </div>
      </div>

      {/* Модули программы */}
      <div className="mt-16">
        <h2 className="text-2xl font-bold mb-6">Что входит в программу</h2>
        <div className="grid gap-4">
          {program!.modules.map((module, idx) => (
            <Card key={idx} className="border-l-4 border-green-600">
              {module}
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
