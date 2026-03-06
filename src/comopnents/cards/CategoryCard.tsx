import React from 'react';
import { categoryCardData, CategoryCardProps } from '../data/category-card-data';
// import { Icon } from 'lucide-react';

    const CategoryCard: React.FC<CategoryCardProps> = ({  icon: Icon, label }) => {
  return (
    <div
      className={`flex flex-col items-center justify-center rounded-2xl bg-white py-4 px-10 min-w-[200px] transition-transform hover:scale-105 border-gray-200 border-3 hover:border-blue-500 hover:bg-blue-100 gap-1`}
    >
      <Icon className="w-6 h-6" />
      <div className=" text-xs font-bold">{label}</div>
    </div>
  );
};

export default CategoryCard;
