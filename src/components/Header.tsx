import React from 'react';
import { Menu } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="bg-sky-400 px-6 py-4">
      <div className="container mx-auto flex items-center justify-between">
        <div className="text-white text-xl font-bold">
          ehya.
        </div>
        
        <nav className="hidden md:flex items-center space-x-8">
          <a href="#" className="text-white hover:text-sky-100 transition-colors">Product</a>
          <a href="#" className="text-white hover:text-sky-100 transition-colors">Landing Page</a>
          <a href="#" className="text-white hover:text-sky-100 transition-colors">Pricing</a>
          <a href="#" className="text-white hover:text-sky-100 transition-colors">About</a>
          <a href="#" className="text-white hover:text-sky-100 transition-colors">Blog</a>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors">
            Login
          </button>
        </nav>

        <button className="md:hidden text-white">
          <Menu size={24} />
        </button>
      </div>
    </header>
  );
};

export default Header;