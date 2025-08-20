'use client'

import Link from "next/link";
import Card from "../../components/Card";
import { allPrograms } from "../../data/programs";

export default function ProgramsPage() {
  return (
    <div className="max-w-7xl mx-auto py-16 px-4">
      <h1 className="text-3xl font-bold mb-8">Все программы обучения</h1>

      <div className="grid gap-6 md:grid-cols-3">
        {allPrograms.map(program => (
          <Link key={program.id} href={`/programs/${program.id}`}>
            <Card className="cursor-pointer hover:shadow-xl transition">
              <img
                src={program.image}
                alt={program.title}
                className="w-full h-40 object-cover rounded mb-4"
              />
              <h3 className="text-xl font-bold mb-2">{program.title}</h3>
              <p className="text-gray-600 mb-2">{program.description}</p>
              <p className="font-semibold text-blue-600">{program.duration}</p>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
