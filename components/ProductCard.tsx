import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../types';
import { CATEGORIES } from '../constants';

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount).replace('₫', 'đ');
};

const getCategoryName = (categoryId: string) => {
  const category = CATEGORIES.find(cat => cat.id === categoryId);
  return category ? category.name : 'Sản phẩm';
};

const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
  const categoryName = getCategoryName(product.category);

  return (
    <Link to={`/product/${product.id}`} className="block group">
      {/*
        Main Card Container:
        - `h-96`: Ensures a fixed height for consistency in the grid.
        - `rounded-xl`: Softer, more modern rounded corners.
        - `shadow-md`, `hover:shadow-2xl`: A subtle base shadow with a more prominent one on hover.
        - `transition-all`, `transform`, `hover:-translate-y-1`: Smooth transition effects for an interactive feel.
        - `flex flex-col`: Stacks the image and content sections vertically.
        - `overflow-hidden`: Clips any content that might overflow the rounded corners.
      */}
      <div className="bg-white rounded-xl shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 overflow-hidden flex flex-col">
        
        {/* Image & Badges Section */}
        <div className="relative bg-gray-50 h-48 flex-shrink-0">
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-full object-contain p-4 group-hover:scale-105 transition-transform duration-300"
          />
          {/* Badges - Pill-shaped for a modern look */}
           <div className="absolute top-3 left-3 flex flex-col gap-2 z-10">
            {product.isHot && (
              <span className="bg-red-500 text-white text-xs font-semibold px-3 py-1 rounded-full shadow">
                HOT
              </span>
            )}
            {product.discount && !product.isHot && (
              <span className="bg-pink-500 text-white text-xs font-semibold px-3 py-1 rounded-full shadow">
                -{product.discount}%
              </span>
            )}
          </div>
        </div>

        {/* Content Section */}
        <div className="p-4 flex flex-col flex-grow">
          {/* Category Name - Provides context */}
          <p className="text-xs text-gray-500 uppercase font-medium mb-1">{categoryName}</p>
          
          {/* Product Title - Fixed height container to prevent layout shifts */}
          <h3 className="text-base text-gray-800 font-semibold mb-2 h-12 overflow-hidden">
            {product.name}
          </h3>

          {/* Divider - Visually separates content from price */}
          <div className="border-t border-gray-100 my-2"></div>
          
          {/* Price Section */}
          <div className="flex items-baseline justify-end space-x-2">
            {product.originalPrice && (
              <p className="text-gray-400 text-sm line-through">{formatCurrency(product.originalPrice)}</p>
            )}
            <p className="text-pink-600 font-bold text-lg">{formatCurrency(product.price)}</p>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
