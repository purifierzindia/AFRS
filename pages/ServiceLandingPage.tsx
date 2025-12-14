import React from 'react';
import { LeadForm } from '../components/LeadForm';
import { Button } from '../components/Button';
import { FloatingCTA } from '../components/FloatingCTA';
import { CheckCircle, Phone, Clock, Award, ShieldCheck, Wrench, Droplets, MapPin, ThumbsUp, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useContent } from '../context/ContentContext';

export const ServiceLandingPage: React.FC = () => {
  const { content } = useContent();
  const phoneLink = `tel:${content.phone.replace(/\s/g, '')}`;
  const waLink = `https://wa.me/${content.whatsapp}`;

  return (
    <div className="min-h-screen bg-white font-sans text-gray-800">
      
      {/* Sticky Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50 py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
            <Link to="/" className="flex items-center gap-2 group">
                <div className="bg-brand-600 text-white p-1.5 rounded group-hover:bg-brand-700 transition-colors">
                    <Droplets size={20} />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-gray-900 leading-none">Aquafresh RO</h1>
                  <span className="text-xs text-gray-500 tracking-wider font-medium">SERVICE CENTER</span>
                </div>
            </Link>
            <div className="flex items-center gap-4">
                <div className="hidden md:block text-right">
                    <p className="text-xs text-gray-500 font-semibold">NEED HELP?</p>
                    <a href={phoneLink} className="text-lg font-bold text-brand-600 leading-none hover:text-brand-800">{content.phone}</a>
                </div>
                <a href={phoneLink}>
                    <Button variant="primary" className="font-bold py-2 px-6">Call Now</Button>
                </a>
            </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative bg-gray-900 text-white py-16 md:py-24">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
             <img 
                src="https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&q=80"
                alt="Clean Water Background"
                className="w-full h-full object-cover opacity-30"
             />
             <div className="absolute inset-0 bg-gradient-to-r from-brand-900 via-brand-800 to-transparent opacity-90"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row gap-12 items-center">
            {/* Left Content */}
            <div className="md:w-1/2 space-y-6">
                <span className="inline-block bg-yellow-400 text-brand-900 font-bold px-3 py-1 text-sm rounded uppercase tracking-wide">
                    Delhi NCR's #1 Choice
                </span>
                <h2 className="text-4xl md:text-5xl font-extrabold leading-tight">
                    Expert RO Repair & Service <br/>
                    <span className="text-brand-300">At Your Doorstep</span>
                </h2>
                <p className="text-lg text-gray-200 leading-relaxed max-w-xl">
                    Don't compromise on health. Get professional water purifier service for all brands (Kent, Aquaguard, Aquafresh) at just <strong>₹{content.servicePrice}</strong>.
                </p>
                
                <div className="space-y-3 pt-4">
                    {[
                        "Same Day Technician Visit",
                        "100% Genuine Spare Parts",
                        "Transparent Pricing - No Hidden Costs"
                    ].map((item, idx) => (
                        <div key={idx} className="flex items-center gap-3">
                            <CheckCircle className="text-yellow-400 flex-shrink-0" size={20} />
                            <span className="font-medium">{item}</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Right Form */}
            <div className="md:w-1/2 w-full max-w-md ml-auto">
                <LeadForm />
            </div>
        </div>
      </section>

      {/* Trust Indicators Bar */}
      <section className="bg-gray-100 border-b border-gray-200 py-8">
         <div className="max-w-7xl mx-auto px-4 flex flex-wrap justify-center md:justify-between items-center gap-6 text-center md:text-left">
            <div className="flex items-center gap-3">
                <div className="bg-white p-3 rounded-full shadow-sm text-brand-600">
                    <Clock size={24} />
                </div>
                <div>
                    <h4 className="font-bold text-gray-900">Same Day Service</h4>
                    <p className="text-xs text-gray-500">Book before 12 PM</p>
                </div>
            </div>
            <div className="flex items-center gap-3">
                <div className="bg-white p-3 rounded-full shadow-sm text-brand-600">
                    <Award size={24} />
                </div>
                <div>
                    <h4 className="font-bold text-gray-900">5000+ Happy Homes</h4>
                    <p className="text-xs text-gray-500">Rated 4.8/5 stars</p>
                </div>
            </div>
            <div className="flex items-center gap-3">
                <div className="bg-white p-3 rounded-full shadow-sm text-brand-600">
                    <ShieldCheck size={24} />
                </div>
                <div>
                    <h4 className="font-bold text-gray-900">Verified Experts</h4>
                    <p className="text-xs text-gray-500">Background checked staff</p>
                </div>
            </div>
         </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
                <h3 className="text-3xl font-bold text-gray-900 mb-4">Complete Water Purifier Solutions</h3>
                <p className="text-gray-600 text-lg">We handle everything from minor repairs to complete unit replacements for all major RO brands.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Service 1 */}
                <div className="bg-white p-8 rounded-xl border border-gray-100 shadow-lg hover:shadow-xl transition-shadow group">
                    <div className="w-14 h-14 bg-blue-50 text-brand-600 rounded-lg flex items-center justify-center mb-6 group-hover:bg-brand-600 group-hover:text-white transition-colors">
                        <Wrench size={28} />
                    </div>
                    <h4 className="text-xl font-bold mb-3">RO Repair Service</h4>
                    <p className="text-gray-600 mb-4">Fix leakage, noise issues, or motor failure. Our experts carry genuine spares to fix your RO on the spot.</p>
                    <ul className="space-y-2 text-sm text-gray-500">
                        <li className="flex gap-2 items-center"><span className="w-1.5 h-1.5 bg-brand-500 rounded-full"></span> Visit Charge: ₹{content.servicePrice} Only</li>
                        <li className="flex gap-2 items-center"><span className="w-1.5 h-1.5 bg-brand-500 rounded-full"></span> 30-Day Repair Warranty</li>
                    </ul>
                </div>

                {/* Service 2 */}
                <div className="bg-white p-8 rounded-xl border border-gray-100 shadow-lg hover:shadow-xl transition-shadow group">
                     <div className="w-14 h-14 bg-blue-50 text-brand-600 rounded-lg flex items-center justify-center mb-6 group-hover:bg-brand-600 group-hover:text-white transition-colors">
                        <Droplets size={28} />
                    </div>
                    <h4 className="text-xl font-bold mb-3">Filter Change / AMC</h4>
                    <p className="text-gray-600 mb-4">Regular maintenance ensures pure water. We replace sediment, carbon, and RO membranes with authentic parts.</p>
                    <ul className="space-y-2 text-sm text-gray-500">
                        <li className="flex gap-2 items-center"><span className="w-1.5 h-1.5 bg-brand-500 rounded-full"></span> Free TDS Check</li>
                        <li className="flex gap-2 items-center"><span className="w-1.5 h-1.5 bg-brand-500 rounded-full"></span> Annual Plans Available</li>
                    </ul>
                </div>

                {/* Service 3 */}
                <div className="bg-white p-8 rounded-xl border border-gray-100 shadow-lg hover:shadow-xl transition-shadow group">
                     <div className="w-14 h-14 bg-blue-50 text-brand-600 rounded-lg flex items-center justify-center mb-6 group-hover:bg-brand-600 group-hover:text-white transition-colors">
                        <SettingsIcon size={28} />
                    </div>
                    <h4 className="text-xl font-bold mb-3">Installation & Shifting</h4>
                    <p className="text-gray-600 mb-4">Bought a new RO or moving houses? We provide professional installation and un-installation services.</p>
                     <ul className="space-y-2 text-sm text-gray-500">
                        <li className="flex gap-2 items-center"><span className="w-1.5 h-1.5 bg-brand-500 rounded-full"></span> Wall Mounting</li>
                        <li className="flex gap-2 items-center"><span className="w-1.5 h-1.5 bg-brand-500 rounded-full"></span> Connection Setup</li>
                    </ul>
                </div>
            </div>
        </div>
      </section>

      {/* Feature Split Section */}
      <section className="bg-gray-50 py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex flex-col md:flex-row items-center gap-12">
                  <div className="md:w-1/2 relative">
                      <div className="absolute top-4 left-4 w-full h-full bg-brand-200 rounded-lg -z-10 transform translate-x-2 translate-y-2"></div>
                      <img 
                        src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80" 
                        alt="RO Service Technician" 
                        className="rounded-lg shadow-xl w-full object-cover h-[400px]"
                      />
                      <div className="absolute bottom-6 right-6 bg-white p-4 rounded shadow-lg max-w-xs">
                          <p className="text-brand-600 font-bold text-lg mb-1">5000+ Satisfied Customers</p>
                          <div className="flex text-yellow-400"><Award size={16} fill="currentColor"/><Award size={16} fill="currentColor"/><Award size={16} fill="currentColor"/><Award size={16} fill="currentColor"/><Award size={16} fill="currentColor"/></div>
                      </div>
                  </div>
                  <div className="md:w-1/2">
                      <h3 className="text-3xl font-bold text-gray-900 mb-6">Why Neighbors in Delhi NCR Trust Us?</h3>
                      <div className="space-y-6">
                          <div className="flex gap-4">
                              <div className="flex-shrink-0 mt-1">
                                  <CheckCircle className="text-brand-600" size={24} />
                              </div>
                              <div>
                                  <h4 className="text-lg font-bold text-gray-900">Transparency First</h4>
                                  <p className="text-gray-600">No surprise costs. We tell you the problem and the price before we start working.</p>
                              </div>
                          </div>
                          <div className="flex gap-4">
                              <div className="flex-shrink-0 mt-1">
                                  <CheckCircle className="text-brand-600" size={24} />
                              </div>
                              <div>
                                  <h4 className="text-lg font-bold text-gray-900">Skilled Technicians</h4>
                                  <p className="text-gray-600">Our team is trained to handle complex membrane issues, pump failures, and electronic faults.</p>
                              </div>
                          </div>
                          <div className="flex gap-4">
                              <div className="flex-shrink-0 mt-1">
                                  <CheckCircle className="text-brand-600" size={24} />
                              </div>
                              <div>
                                  <h4 className="text-lg font-bold text-gray-900">Quick Turnaround</h4>
                                  <p className="text-gray-600">We understand water is essential. That's why we prioritize same-day visits for all service calls.</p>
                              </div>
                          </div>
                      </div>
                      <div className="mt-8">
                          <a href={phoneLink}>
                              <Button className="font-bold">Book a Technician Now</Button>
                          </a>
                      </div>
                  </div>
              </div>
          </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h3 className="text-3xl font-bold text-center mb-12">What Our Customers Say</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {[
                      {
                          text: "I called them at 10 AM and the technician was at my place by 12. Fixed the low water flow issue quickly. Very professional.",
                          author: "Suresh Kumar",
                          loc: "Noida Sec 74"
                      },
                      {
                          text: "I booked a service for my RO which was making noise. The technician was polite and knowledgeable. He replaced the filter and now it's working perfectly.",
                          author: "Anita Desai",
                          loc: "Indirapuram"
                      },
                      {
                          text: "Using their AMC service for 2 years now. Regular filter changes are done on time without me having to call them.",
                          author: "Rajiv Malhotra",
                          loc: "Gurgaon"
                      }
                  ].map((t, i) => (
                      <div key={i} className="bg-gray-50 p-8 rounded-xl relative">
                          <div className="text-brand-200 absolute top-4 left-4">
                              <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor"><path d="M14.017 21L14.017 18C14.017 16.896 14.321 15.923 14.929 15.081C15.537 14.239 16.354 13.535 17.379 12.969L16.279 8.96904C14.777 9.40504 13.435 10.375 12.253 11.879C11.071 13.383 10.48 15.09 10.48 17L10.48 21L14.017 21ZM4.537 21L4.537 18C4.537 16.896 4.841 15.923 5.449 15.081C6.057 14.239 6.874 13.535 7.899 12.969L6.799 8.96904C5.297 9.40504 3.955 10.375 2.773 11.879C1.591 13.383 1 15.09 1 17L1 21L4.537 21Z" /></svg>
                          </div>
                          <p className="text-gray-700 italic relative z-10 mb-6 pt-4">{t.text}</p>
                          <div className="flex items-center gap-3">
                              <div className="w-10 h-10 bg-brand-600 rounded-full flex items-center justify-center text-white font-bold">
                                  {t.author[0]}
                              </div>
                              <div>
                                  <p className="font-bold text-gray-900 text-sm">{t.author}</p>
                                  <p className="text-xs text-gray-500">{t.loc}</p>
                              </div>
                          </div>
                      </div>
                  ))}
              </div>
          </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-brand-600 py-12 text-center text-white">
          <div className="max-w-4xl mx-auto px-4">
              <h2 className="text-3xl font-bold mb-4">Need Urgent RO Repair?</h2>
              <p className="text-brand-100 mb-8 text-lg">Our technicians are available in your area right now.</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a href={phoneLink} className="bg-white text-brand-600 px-8 py-3 rounded-md font-bold text-lg hover:bg-gray-100 transition-colors">
                      Call {content.phone}
                  </a>
                  <a href={`${waLink}?text=I%20need%20RO%20Repair`} className="bg-green-500 text-white px-8 py-3 rounded-md font-bold text-lg hover:bg-green-600 transition-colors flex items-center justify-center gap-2">
                     <MessageCircle size={20} /> WhatsApp Us
                  </a>
              </div>
          </div>
      </section>

      <footer className="bg-gray-900 text-gray-400 py-8 text-center text-sm">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                <p>&copy; 2025 Aquafresh RO Shop. All rights reserved.</p>
                <div className="flex gap-4">
                    <Link to="/" className="hover:text-white">Home Website</Link>
                    <span className="hidden md:inline">|</span>
                    <a href={phoneLink} className="hover:text-white">Support</a>
                </div>
            </div>
          </div>
      </footer>

      <FloatingCTA />
    </div>
  );
};

const SettingsIcon = ({ size, className }: { size: number, className?: string }) => (
    <svg 
        xmlns="http://www.w3.org/2000/svg" 
        width={size} 
        height={size} 
        viewBox="0 0 24 24" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
        className={className}
    >
        <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.47a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"></path>
        <circle cx="12" cy="12" r="3"></circle>
    </svg>
);