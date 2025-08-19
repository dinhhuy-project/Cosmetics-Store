import React from 'react';
import { Link } from 'react-router-dom';
import { CartItem } from '../types';
import TrashIcon from '../components/TrashIcon';

interface CartPageProps {
  cartItems: CartItem[];
  onUpdateQuantity: (productId: number, quantity: number) => void;
  onRemoveItem: (productId: number) => void;
}

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount).replace('₫', 'đ');
};

const CartPage: React.FC<CartPageProps> = ({ cartItems, onUpdateQuantity, onRemoveItem }) => {

  if (cartItems.length === 0) {
    return (
      <div className="container mx-auto p-8 text-center bg-white shadow-md rounded-lg mt-8">
        <h1 className="text-3xl font-bold text-gray-700 mb-4">Giỏ hàng của bạn đang trống</h1>
        <p className="text-gray-500 mb-6">Hãy thêm sản phẩm vào giỏ hàng để tiếp tục mua sắm.</p>
        <Link 
          to="/" 
          className="bg-pink-500 text-white font-bold py-3 px-6 rounded-lg hover:bg-pink-600 transition-colors duration-300 inline-block"
        >
          Tiếp tục mua sắm
        </Link>
      </div>
    );
  }

  const totalPrice = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

  return (
    <div className="container mx-auto p-4 sm:p-6 lg:p-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Giỏ hàng</h1>
      <div className="bg-white rounded-lg shadow-md">
        {/* Cart Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="border-b">
              <tr>
                <th className="p-4 font-semibold text-gray-600">Sản phẩm</th>
                <th className="p-4 font-semibold text-gray-600">Giá</th>
                <th className="p-4 font-semibold text-gray-600 text-center">Số lượng</th>
                <th className="p-4 font-semibold text-gray-600 text-right">Tạm tính</th>
                <th className="p-4"></th>
              </tr>
            </thead>
            <tbody>
              {cartItems.map(item => (
                <tr key={item.id} className="border-b">
                  <td className="p-4">
                    <div className="flex items-center space-x-4">
                      <img src={item.imageUrl} alt={item.name} className="w-20 h-20 object-contain rounded-md" />
                      <span className="font-medium text-gray-700">{item.name}</span>
                    </div>
                  </td>
                  <td className="p-4 font-medium">{formatCurrency(item.price)}</td>
                  <td className="p-4">
                    <div className="flex items-center justify-center border border-gray-300 rounded w-fit mx-auto">
                       <button onClick={() => onUpdateQuantity(item.id, item.quantity - 1)} className="px-3 py-1 text-lg font-bold">-</button>
                       <input 
                         type="text" 
                         value={item.quantity} 
                         readOnly 
                         className="w-12 text-center border-l border-r"
                       />
                       <button onClick={() => onUpdateQuantity(item.id, item.quantity + 1)} className="px-3 py-1 text-lg font-bold">+</button>
                     </div>
                  </td>
                  <td className="p-4 font-bold text-right">{formatCurrency(item.price * item.quantity)}</td>
                  <td className="p-4 text-right">
                    <button onClick={() => onRemoveItem(item.id)} className="text-gray-400 hover:text-red-500">
                      <TrashIcon className="w-6 h-6" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {/* Cart Footer */}
        <div className="p-6 flex flex-col sm:flex-row justify-between items-center">
          <Link to="/" className="text-pink-500 font-semibold hover:underline mb-4 sm:mb-0">
            ← Tiếp tục mua sắm
          </Link>
          <div className="text-right">
            <p className="text-xl font-bold text-gray-800">Tổng cộng: {formatCurrency(totalPrice)}</p>
            <p className="text-sm text-gray-500">Thuế và phí vận chuyển sẽ được tính khi thanh toán.</p>
            <button className="w-full sm:w-auto mt-4 bg-pink-500 text-white font-bold py-3 px-8 rounded-lg hover:bg-pink-600 transition-colors duration-300">
              Thanh toán
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;