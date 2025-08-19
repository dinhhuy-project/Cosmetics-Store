import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import SearchIcon from './SearchIcon';
import UserIcon from './UserIcon';
import CartIcon from './CartIcon';

interface HeaderProps {
  cartItemCount: number;
}

const Header: React.FC<HeaderProps> = ({ cartItemCount }) => {
  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `text-gray-600 hover:text-pink-500 transition-colors duration-300 font-medium ${isActive ? 'text-pink-500' : ''}`;

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="text-2xl font-bold text-gray-800">
            Big <span className="text-pink-500">MARKET</span>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex space-x-8">
            <NavLink to="/" className={navLinkClass}>Home</NavLink>
            <NavLink to="/shop" className={navLinkClass}>Shop</NavLink>
            <NavLink to="/about" className={navLinkClass}>About</NavLink>
            <NavLink to="/contact" className={navLinkClass}>Contact</NavLink>
          </nav>

          {/* Icons */}
          <div className="flex items-center space-x-6">
            <button className="text-gray-600 hover:text-pink-500 transition-colors">
              <SearchIcon className="w-6 h-6" />
            </button>
            <button className="text-gray-600 hover:text-pink-500 transition-colors">
              <UserIcon className="w-6 h-6" />
            </button>
            <NavLink to="/cart" className="text-gray-600 hover:text-pink-500 transition-colors relative">
              <CartIcon className="w-6 h-6" />
              {cartItemCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-pink-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {cartItemCount}
                </span>
              )}
            </NavLink>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;