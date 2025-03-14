import React from 'react';
import Logo from './common/Logo';

const Header = () => {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-10">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <Logo />
        
        <nav className="hidden md:flex space-x-8">
          <a href="#features" className="text-gray-600 hover:text-red-500 transition-colors">Features</a>
          <a href="#how-it-works" className="text-gray-600 hover:text-red-500 transition-colors">How It Works</a>
          <a href="#pricing" className="text-gray-600 hover:text-red-500 transition-colors">Pricing</a>
          <a href="#testimonials" className="text-gray-600 hover:text-red-500 transition-colors">Testimonials</a>
        </nav>
        
        <div className="flex items-center space-x-4">
          <a href="#" className="hidden md:block text-gray-600 hover:text-red-500 transition-colors">Log In</a>
          <a href="#" className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors">Get Started</a>
        </div>
      </div>
    </header>
  );
};

export default Header;