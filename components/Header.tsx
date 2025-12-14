import React, { useState } from 'react';
import { Menu, X, Phone, MessageCircle, Droplets } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useContent } from '../context/ContentContext';

export const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { content } = useContent();

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'Book RO Service', href: '/service-landing' },
    { name: 'Buy New RO', href: '/buy-new-ro' },
    { name: 'Offer', href: '#offer' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    
    // Extract ID from href
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <header className="bg-white shadow-sm sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center gap-2">
              <div className="bg-brand-600 p-2 rounded-full text-white">
                <Droplets size={24} />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-xl text-gray-900 leading-tight">Aquafresh RO Shop</span>
                <span className="text-xs text-brand-600 font-medium tracking-wide">by FLOWLIFE RO</span>
              </div>
            </Link>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <nav className="flex space-x-6">
              {navLinks.map((link) => (
                link.href.startsWith('/') ? (
                  <Link
                    key={link.name}
                    to={link.href}
                    className="text-gray-600 hover:text-brand-600 font-medium transition-colors cursor-pointer"
                  >
                    {link.name}
                  </Link>
                ) : (
                  <a
                    key={link.name}
                    href={link.href}
                    className="text-gray-600 hover:text-brand-600 font-medium transition-colors cursor-pointer"
                    onClick={(e) => handleScroll(e, link.href)}
                  >
                    {link.name}
                  </a>
                )
              ))}
            </nav>
            <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
              <a href={`tel:${content.phone.replace(/\s/g, '')}`} className="flex items-center gap-1 text-gray-700 font-semibold hover:text-brand-600">
                <Phone size={18} />
                <span>{content.phone}</span>
              </a>
              <a 
                href={`https://wa.me/${content.whatsapp}`} 
                target="_blank"
                rel="noreferrer"
                className="bg-green-500 text-white p-2 rounded-full hover:bg-green-600 transition-colors"
                aria-label="Chat on WhatsApp"
              >
                <MessageCircle size={20} />
              </a>
            </div>
          </div>

          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-brand-600 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-brand-500"
              aria-controls="mobile-menu"
              aria-expanded={isOpen}
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden absolute top-20 left-0 w-full bg-white border-t border-gray-200 shadow-lg z-50" id="mobile-menu">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              link.href.startsWith('/') ? (
                <Link
                  key={link.name}
                  to={link.href}
                  className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-brand-600 hover:bg-gray-50 cursor-pointer"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
              ) : (
                <a
                  key={link.name}
                  href={link.href}
                  className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-brand-600 hover:bg-gray-50 cursor-pointer"
                  onClick={(e) => handleScroll(e, link.href)}
                >
                  {link.name}
                </a>
              )
            ))}
            <a
              href={`tel:${content.phone.replace(/\s/g, '')}`}
              className="block px-3 py-2 rounded-md text-base font-medium text-brand-600 font-bold"
            >
              Call: {content.phone}
            </a>
          </div>
        </div>
      )}
    </header>
  );
};