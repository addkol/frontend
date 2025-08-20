import { FC } from "react";

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

const Card: FC<CardProps> = ({ children, className }) => {
  return (
    <div
      className={`p-6 rounded-xl shadow-sm bg-white border border-gray-100 hover:shadow-lg hover:border-blue-300 transition duration-300 ${className}`}
    >
      {children}
    </div>
  );
};

export default Card;
