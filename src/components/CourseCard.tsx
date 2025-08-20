import { FC } from "react";
import Card from "./Card";
import { useRouter } from "next/navigation";

interface CourseCardProps {
  id: number;
  title: string;
  description: string;
  price: string;
}

const CourseCard: FC<CourseCardProps> = ({ id, title, description, price }) => {
  const router = useRouter();

  return (
    <Card className="hover:shadow-lg transition cursor-pointer">
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-600 mb-4">{description}</p>
      <p className="font-bold mb-4">{price}</p>
      <button
        onClick={() => router.push(`/course/${id}`)}
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
      >
        Подробнее
      </button>
    </Card>
  );
};

export default CourseCard;
