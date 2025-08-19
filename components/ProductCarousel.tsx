import React, { useState, useEffect, useMemo } from 'react';
import { Product } from '../types';
import ProductCard from './ProductCard';

interface ProductCarouselProps {
  products: Product[];
  itemsPerPage?: number;
  autoPlayInterval?: number;
}

const ProductCarousel: React.FC<ProductCarouselProps> = ({ products, itemsPerPage = 4, autoPlayInterval = 5000 }) => {
  const [currentPage, setCurrentPage] = useState(0);

  const productPages = useMemo(() => {
    const pages = [];
    for (let i = 0; i < products.length; i += itemsPerPage) {
      pages.push(products.slice(i, i + itemsPerPage));
    }
    return pages;
  }, [products, itemsPerPage]);

  const totalPages = productPages.length;

  useEffect(() => {
    if (totalPages <= 1) return;

    const timer = setInterval(() => {
      setCurrentPage((prevPage) => (prevPage + 1) % totalPages);
    }, autoPlayInterval);

    return () => clearInterval(timer);
  }, [totalPages, autoPlayInterval]);

  if (totalPages === 0) {
    return null;
  }

  return (
    <div className="relative">
      <div className="overflow-hidden">
        <div
          className="flex transition-transform duration-700 ease-in-out"
          style={{ transform: `translateX(-${currentPage * 100}%)` }}
        >
          {productPages.map((page, pageIndex) => (
            <div key={pageIndex} className="w-full flex-shrink-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {page.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {totalPages > 1 && (
        <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 flex space-x-3">
          {productPages.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentPage(index)}
              aria-label={`Go to slide ${index + 1}`}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                currentPage === index ? 'bg-pink-500 scale-125' : 'bg-gray-300 hover:bg-gray-400'
              }`}
            ></button>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductCarousel;