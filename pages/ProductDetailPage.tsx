import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { PRODUCTS } from '../constants';
import ProductCarousel from '../components/ProductCarousel';
import { Product } from '../types';

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount).replace('₫', 'đ');
};

interface ProductDetailPageProps {
  onAddToCart: (product: Product, quantity: number) => void;
}

const ProductDetailPage: React.FC<ProductDetailPageProps> = ({ onAddToCart }) => {
  const { id } = useParams<{ id: string }>();
  const [quantity, setQuantity] = useState(1);
  const product = PRODUCTS.find(p => p.id === Number(id));

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!product) {
    return (
      <div className="container mx-auto p-8 text-center">
        <h1 className="text-2xl font-bold">Sản phẩm không tồn tại</h1>
        <Link to="/" className="text-blue-600 hover:underline mt-4 inline-block">Quay về trang chủ</Link>
      </div>
    );
  }
  
  const relatedProducts = PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 8);

  const handleQuantityChange = (amount: number) => {
    setQuantity(prev => Math.max(1, prev + amount));
  };

  const handleAddToCartClick = () => {
    onAddToCart(product, quantity);
    alert(`${quantity} "${product.name}" đã được thêm vào giỏ hàng!`);
  }

  return (
    <div className="container mx-auto p-4 sm:p-6 lg:p-8">
      <div className="bg-white p-8 rounded-lg shadow-md mb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Product Image */}
          <div className="flex items-center justify-center p-4 border rounded-lg">
            <img src={product.imageUrl} alt={product.name} className="max-w-full h-auto max-h-96 object-contain" />
          </div>

          {/* Product Details */}
          <div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">{product.name}</h1>
            <div className="flex items-center space-x-4 mb-4">
              <p className="text-3xl font-bold text-pink-500">{formatCurrency(product.price)}</p>
              {product.originalPrice && (
                <p className="text-xl text-gray-400 line-through">{formatCurrency(product.originalPrice)}</p>
              )}
            </div>
            <p className="text-gray-600 mb-6 leading-relaxed">{product.description}</p>
            
            <div className="flex items-center space-x-4 mb-6">
              <label htmlFor="quantity" className="font-semibold">Số lượng:</label>
              <div className="flex items-center border border-gray-300 rounded">
                <button onClick={() => handleQuantityChange(-1)} className="px-3 py-1 text-lg font-bold">-</button>
                <input 
                  type="text" 
                  id="quantity" 
                  value={quantity} 
                  readOnly 
                  className="w-12 text-center border-l border-r"
                />
                <button onClick={() => handleQuantityChange(1)} className="px-3 py-1 text-lg font-bold">+</button>
              </div>
            </div>

            <button 
              onClick={handleAddToCartClick}
              className="w-full bg-pink-500 text-white font-bold py-3 px-6 rounded-lg hover:bg-pink-600 transition-colors duration-300"
            >
              Thêm vào giỏ hàng
            </button>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
         <div className="pb-12">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Sản phẩm liên quan</h2>
            <ProductCarousel products={relatedProducts} />
        </div>
      )}
    </div>
  );
};

export default ProductDetailPage;