
import React, { useState } from 'react';
import { BUSINESS_INFO } from '../constants';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'Booking', href: '#booking' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Blog', href: '#blog' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header className="fixed w-full z-50 glass shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center">
            <a href="#home" className="flex items-center">
              <i className="fa-solid fa-sink text-blue-600 text-3xl mr-2"></i>
              <div>
                <span className="text-xl font-bold text-gray-900 block leading-tight">RUDAHIGWA</span>
                <span className="text-sm font-semibold text-blue-600 tracking-wider">SMART PLUMBING</span>
              </div>
            </a>
          </div>

          <nav className="hidden md:flex space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-gray-600 hover:text-blue-600 font-medium transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>

          <div className="hidden md:block">
            <a
              href={`tel:${BUSINESS_INFO.phone}`}
              className="bg-blue-600 text-white px-6 py-3 rounded-full font-bold hover:bg-blue-700 transition-colors flex items-center shadow-lg"
            >
              <i className="fa-solid fa-phone mr-2"></i>
              {BUSINESS_INFO.phone}
            </a>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-600 hover:text-blue-600 focus:outline-none"
            >
              <i className={`fa-solid ${isOpen ? 'fa-xmark' : 'fa-bars'} text-2xl`}></i>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden glass border-t border-gray-100">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block px-3 py-2 text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-md"
              >
                {link.name}
              </a>
            ))}
            <div className="mt-4 px-3">
               <a
                href={`tel:${BUSINESS_INFO.phone}`}
                className="w-full bg-blue-600 text-white px-6 py-3 rounded-xl font-bold flex justify-center items-center shadow-md"
              >
                <i className="fa-solid fa-phone mr-2"></i>
                Call Now
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
