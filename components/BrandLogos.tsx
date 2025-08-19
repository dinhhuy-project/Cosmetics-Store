import React from 'react';
import { BRANDS } from '../constants';

const BrandLogos: React.FC = () => {
  return (
    <div className="bg-white py-12 border-t border-gray-200">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-y-8 gap-x-4 items-center">
          {BRANDS.map((brand) => (
            <div key={brand.id} className="flex justify-center">
              <img 
                src={brand.imageUrl} 
                alt={brand.name} 
                className="h-12 object-contain grayscale opacity-60 hover:opacity-100 hover:grayscale-0 transition-all duration-300"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BrandLogos;