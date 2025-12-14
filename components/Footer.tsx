import React from 'react';
import { Droplets, Phone, MapPin, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useContent } from '../context/ContentContext';

export const Footer: React.FC = () => {
  const { content } = useContent();
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand Info */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Droplets className="text-brand-500" />
              <span className="text-xl font-bold">Aquafresh RO Shop</span>
            </div>
            <p className="text-gray-400 text-sm mb-4">
              Providing pure, healthy water solutions across Delhi NCR. Trusted sales and expert service.
            </p>
            <p className="font-semibold text-brand-400">Pure Water, Pure Health</p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4 border-b border-gray-700 pb-2 inline-block">Quick Links</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#home" onClick={(e) => handleScroll(e, 'home')} className="hover:text-white transition-colors cursor-pointer">Home</a></li>
              <li><a href="#services" onClick={(e) => handleScroll(e, 'services')} className="hover:text-white transition-colors cursor-pointer">Services</a></li>
              <li><a href="#offer" onClick={(e) => handleScroll(e, 'offer')} className="hover:text-white transition-colors cursor-pointer">Special Offer</a></li>
              <li><a href="#contact" onClick={(e) => handleScroll(e, 'contact')} className="hover:text-white transition-colors cursor-pointer">Contact Us</a></li>
              <li><Link to="/admin" className="hover:text-white transition-colors cursor-pointer opacity-50 text-xs">Admin Login</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4 border-b border-gray-700 pb-2 inline-block">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="text-brand-500 flex-shrink-0 mt-1" size={18} />
                <span className="text-gray-400 text-sm">Serving Delhi, Noida, Ghaziabad, Gurgaon, Faridabad</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="text-brand-500 flex-shrink-0" size={18} />
                <a href={`tel:${content.phone.replace(/\s/g, '')}`} className="text-gray-400 hover:text-white transition-colors">{content.phone}</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="text-brand-500 flex-shrink-0" size={18} />
                <a href={`mailto:${content.email}`} className="text-gray-400 hover:text-white transition-colors">{content.email}</a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Aquafresh RO Shop by FLOWLIFE RO. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};