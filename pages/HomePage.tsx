import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import ProductCard from '../components/ProductCard';
import PromoBanner from '../components/PromoBanner';
import Slideshow from '../components/Slideshow';
import Pagination from '../components/Pagination';
import { CATEGORIES, PRODUCTS, SLIDES } from '../constants';
import { Product as ProductType } from '../types';

const PRODUCTS_PER_PAGE = 6;

const HomePage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);

  // Reset to first page when category changes
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory]);

  const allFilteredProducts =
    selectedCategory === 'all'
      ? PRODUCTS
      : PRODUCTS.filter(p => p.category === selectedCategory);

  const totalPages = Math.ceil(allFilteredProducts.length / PRODUCTS_PER_PAGE);
  const indexOfLastProduct = currentPage * PRODUCTS_PER_PAGE;
  const indexOfFirstProduct = indexOfLastProduct - PRODUCTS_PER_PAGE;
  const currentProducts = allFilteredProducts.slice(
    indexOfFirstProduct,
    indexOfLastProduct
  );

  return (
    <>
      <div className="border-t-4 border-pink-400"></div>
      <div className="container mx-auto p-4 sm:p-6 lg:p-8">
        <Slideshow slides={SLIDES} />

        <div className="flex flex-col lg:flex-row gap-8 mt-8">
          <Sidebar
            categories={CATEGORIES}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />
          <div className="flex-1">
            <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] gap-px border border-gray-200">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px">
                {currentProducts.length > 0 ? (
                  currentProducts.map((product: ProductType) => (
                    <ProductCard key={product.id} product={product} />
                  ))
                ) : (
                  <div className="col-span-1 sm:col-span-2 lg:col-span-3 bg-white p-8 text-center text-gray-500">
                    Không tìm thấy sản phẩm nào.
                  </div>
                )}
              </div>
              <div className="bg-white">
                <PromoBanner />
              </div>
            </div>
            
            {totalPages > 1 && (
              <div className="mt-8 flex justify-center">
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={setCurrentPage}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default HomePage;