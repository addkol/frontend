import { FC } from "react";
import Card from "./Card";

interface ProgramCardProps {
  title: string;
  description: string;
  coursesCount: number;
}

const ProgramCard: FC<ProgramCardProps> = ({ title, description, coursesCount }) => {
  return (
    <Card className="hover:shadow-lg transition cursor-pointer">
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-600 mb-2">{description}</p>
      <p className="text-gray-500">Курсов: {coursesCount}</p>
    </Card>
  );
};

export default ProgramCard;
