import React from 'react';
import { Category } from '../types';
import HeartIcon from './HeartIcon';

interface SidebarProps {
  categories: Category[];
  selectedCategory: string;
  onSelectCategory: (categoryId: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ categories, selectedCategory, onSelectCategory }) => {
  return (
    <aside className="w-full lg:w-64 flex-shrink-0">
      <div className="bg-white border border-gray-200">
        <div className="p-4 border-b border-gray-200 flex items-center space-x-3">
          <HeartIcon className="w-8 h-8 text-pink-500" />
          <h2 className="text-lg font-semibold text-gray-800">MỸ PHẨM</h2>
        </div>
        <ul>
          {categories.map((category, index) => (
            <li key={category.id}>
              <button
                onClick={() => onSelectCategory(category.id)}
                className={`w-full text-left px-4 py-3 text-sm font-medium transition-colors duration-200 ${
                  selectedCategory === category.id
                    ? 'bg-pink-400 text-white'
                    : 'text-gray-600 hover:bg-gray-100'
                } ${index < categories.length - 1 ? 'border-b border-gray-200' : ''}`}
              >
                {category.name}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
};

export default Sidebar;