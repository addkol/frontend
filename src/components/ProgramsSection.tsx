import Card from './Card';
import Link from 'next/link';

interface Program {
  id: number;
  title: string;
  description: string;
  duration: string;
}

interface ProgramsSectionProps {
  programs?: Program[];
}

const ProgramsSection: React.FC<ProgramsSectionProps> = ({ programs }) => {
  if (!programs || programs.length === 0) return null;

  return (
    <section className="mb-16">
      <h2 className="text-2xl font-bold mb-6">Популярные программы</h2>
      <div className="grid gap-6 md:grid-cols-3">
        {programs.map(program => (
          <Card key={program.id} className="hover:shadow-lg transition transform hover:scale-105 cursor-pointer p-6">
  <h3 className="text-xl font-bold mb-2">{program.title}</h3>
  <p className="text-gray-600 mb-2">{program.description}</p>
  <p className="font-semibold text-blue-600 mb-4">{program.duration}</p>
  <Link href={`/program/${program.id}`} className="inline-block bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition">
    Подробнее
  </Link>
</Card>

        ))}
      </div>
    </section>
  );
};

export default ProgramsSection;
