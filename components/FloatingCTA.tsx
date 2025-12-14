import React from 'react';
import { Phone, MessageCircle } from 'lucide-react';
import { useContent } from '../context/ContentContext';

export const FloatingCTA: React.FC = () => {
  const { content } = useContent();

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 shadow-lg p-2 md:hidden flex gap-2">
      <a 
        href={`tel:${content.phone.replace(/\s/g, '')}`} 
        className="flex-1 flex items-center justify-center gap-2 bg-brand-600 text-white py-3 rounded-md font-semibold"
      >
        <Phone className="w-5 h-5" />
        Call Now
      </a>
      <a 
        href={`https://wa.me/${content.whatsapp}?text=Hi,%20I%20need%20RO%20Service`} 
        target="_blank" 
        rel="noopener noreferrer"
        className="flex-1 flex items-center justify-center gap-2 bg-green-500 text-white py-3 rounded-md font-semibold"
      >
        <MessageCircle className="w-5 h-5" />
        WhatsApp
      </a>
    </div>
  );
};