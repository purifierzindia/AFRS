import React from 'react';
import { LeadForm } from '../components/LeadForm';
import { Button } from '../components/Button';
import { FloatingCTA } from '../components/FloatingCTA';
import { CheckCircle, Phone, Clock, Award, ShieldCheck, Zap, Droplets, Truck, Star, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useContent } from '../context/ContentContext';

export const NewROLandingPage: React.FC = () => {
  const { content } = useContent();
  const phoneLink = `tel:${content.phone.replace(/\s/g, '')}`;
  const waLink = `https://wa.me/${content.whatsapp}?text=I%20want%20to%20buy%20New%20RO`;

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
                  <span className="text-xs text-gray-500 tracking-wider font-medium">SALES & OFFERS</span>
                </div>
            </Link>
            <div className="flex items-center gap-4">
                <div className="hidden md:block text-right">
                    <p className="text-xs text-gray-500 font-semibold">ORDER NOW</p>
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
                src="https://images.unsplash.com/photo-1605280263929-1c42c62c94c8?auto=format&fit=crop&q=80"
                alt="Modern Kitchen with Clean Water"
                className="w-full h-full object-cover opacity-30"
             />
             <div className="absolute inset-0 bg-gradient-to-r from-brand-900 via-brand-800 to-transparent opacity-90"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row gap-12 items-center">
            {/* Left Content */}
            <div className="md:w-1/2 space-y-6">
                <span className="inline-block bg-yellow-400 text-brand-900 font-bold px-3 py-1 text-sm rounded uppercase tracking-wide">
                    New Launch Offer
                </span>
                <h2 className="text-4xl md:text-5xl font-extrabold leading-tight">
                    Bring Home Purest Health <br/>
                    <span className="text-brand-300">Aquafresh Copper RO</span>
                </h2>
                <p className="text-lg text-gray-200 leading-relaxed max-w-xl">
                    Experience the goodness of Copper + Alkaline water. Advanced 12-stage purification technology at an unbeatable factory price.
                </p>
                <div className="text-3xl font-bold text-yellow-400">
                    ₹{content.newROPrice} <span className="text-gray-400 text-xl line-through font-normal">₹{content.newROMrp}</span> <span className="text-sm text-white font-medium bg-green-600 px-2 py-1 rounded ml-2">FLAT 50% OFF</span>
                </div>
                
                <div className="space-y-3 pt-4">
                    {[
                        "Free Installation & Delivery",
                        "1 Year Warranty*",
                        "Pay on Delivery Available"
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
                <LeadForm defaultService={`New Copper RO @ ₹${content.newROPrice}`} />
            </div>
        </div>
      </section>

      {/* Trust Indicators Bar */}
      <section className="bg-gray-100 border-b border-gray-200 py-8">
         <div className="max-w-7xl mx-auto px-4 flex flex-wrap justify-center md:justify-between items-center gap-6 text-center md:text-left">
            <div className="flex items-center gap-3">
                <div className="bg-white p-3 rounded-full shadow-sm text-brand-600">
                    <Truck size={24} />
                </div>
                <div>
                    <h4 className="font-bold text-gray-900">Fast Delivery</h4>
                    <p className="text-xs text-gray-500">Installation within 24 hours</p>
                </div>
            </div>
            <div className="flex items-center gap-3">
                <div className="bg-white p-3 rounded-full shadow-sm text-brand-600">
                    <Award size={24} />
                </div>
                <div>
                    <h4 className="font-bold text-gray-900">Best Price Guarantee</h4>
                    <p className="text-xs text-gray-500">Direct from Manufacturer</p>
                </div>
            </div>
            <div className="flex items-center gap-3">
                <div className="bg-white p-3 rounded-full shadow-sm text-brand-600">
                    <ShieldCheck size={24} />
                </div>
                <div>
                    <h4 className="font-bold text-gray-900">1 Year Warranty</h4>
                    <p className="text-xs text-gray-500">On-site service support</p>
                </div>
            </div>
         </div>
      </section>

      {/* Product Features Grid */}
      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
                <h3 className="text-3xl font-bold text-gray-900 mb-4">Why Choose Aquafresh Omega?</h3>
                <p className="text-gray-600 text-lg">Designed for Indian water conditions. Treat hard water up to 2000 TDS with ease.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Feature 1 */}
                <div className="bg-white p-8 rounded-xl border border-gray-100 shadow-lg hover:shadow-xl transition-shadow group">
                    <div className="w-14 h-14 bg-orange-50 text-orange-600 rounded-lg flex items-center justify-center mb-6 group-hover:bg-orange-600 group-hover:text-white transition-colors">
                        <ShieldCheck size={28} />
                    </div>
                    <h4 className="text-xl font-bold mb-3">Copper + Zinc Technology</h4>
                    <p className="text-gray-600 mb-4">Get the health benefits of copper. Boosts immunity and digestion while ensuring pure water.</p>
                    <ul className="space-y-2 text-sm text-gray-500">
                        <li className="flex gap-2 items-center"><span className="w-1.5 h-1.5 bg-orange-500 rounded-full"></span> Bacteria Removal</li>
                        <li className="flex gap-2 items-center"><span className="w-1.5 h-1.5 bg-orange-500 rounded-full"></span> Added Minerals</li>
                    </ul>
                </div>

                {/* Feature 2 */}
                <div className="bg-white p-8 rounded-xl border border-gray-100 shadow-lg hover:shadow-xl transition-shadow group">
                     <div className="w-14 h-14 bg-blue-50 text-brand-600 rounded-lg flex items-center justify-center mb-6 group-hover:bg-brand-600 group-hover:text-white transition-colors">
                        <Droplets size={28} />
                    </div>
                    <h4 className="text-xl font-bold mb-3">12L Huge Storage</h4>
                    <p className="text-gray-600 mb-4">Never run out of water. Large storage tank suitable for big families and offices.</p>
                    <ul className="space-y-2 text-sm text-gray-500">
                        <li className="flex gap-2 items-center"><span className="w-1.5 h-1.5 bg-brand-500 rounded-full"></span> Food Grade Plastic</li>
                        <li className="flex gap-2 items-center"><span className="w-1.5 h-1.5 bg-brand-500 rounded-full"></span> Auto-Fill Technology</li>
                    </ul>
                </div>

                {/* Feature 3 */}
                <div className="bg-white p-8 rounded-xl border border-gray-100 shadow-lg hover:shadow-xl transition-shadow group">
                     <div className="w-14 h-14 bg-green-50 text-green-600 rounded-lg flex items-center justify-center mb-6 group-hover:bg-green-600 group-hover:text-white transition-colors">
                        <Zap size={28} />
                    </div>
                    <h4 className="text-xl font-bold mb-3">Fully Automatic</h4>
                    <p className="text-gray-600 mb-4">Smart operation with auto shut-off. Works even with low water pressure.</p>
                     <ul className="space-y-2 text-sm text-gray-500">
                        <li className="flex gap-2 items-center"><span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span> Power Saving</li>
                        <li className="flex gap-2 items-center"><span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span> LED Indicators</li>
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
                        src="https://images.unsplash.com/photo-1581578731117-104f2a41272c?auto=format&fit=crop&q=80" 
                        alt="Happy Kid Drinking Water" 
                        className="rounded-lg shadow-xl w-full object-cover h-[400px]"
                      />
                      <div className="absolute bottom-6 right-6 bg-white p-4 rounded shadow-lg max-w-xs">
                          <p className="text-brand-600 font-bold text-lg mb-1">Trusted by 5000+ Moms</p>
                          <div className="flex text-yellow-400"><Star size={16} fill="currentColor"/><Star size={16} fill="currentColor"/><Star size={16} fill="currentColor"/><Star size={16} fill="currentColor"/><Star size={16} fill="currentColor"/></div>
                      </div>
                  </div>
                  <div className="md:w-1/2">
                      <h3 className="text-3xl font-bold text-gray-900 mb-6">Why Buy From Us Directly?</h3>
                      <div className="space-y-6">
                          <div className="flex gap-4">
                              <div className="flex-shrink-0 mt-1">
                                  <CheckCircle className="text-brand-600" size={24} />
                              </div>
                              <div>
                                  <h4 className="text-lg font-bold text-gray-900">Direct Factory Pricing</h4>
                                  <p className="text-gray-600">No middlemen commission. You save up to 50% compared to market rates.</p>
                              </div>
                          </div>
                          <div className="flex gap-4">
                              <div className="flex-shrink-0 mt-1">
                                  <CheckCircle className="text-brand-600" size={24} />
                              </div>
                              <div>
                                  <h4 className="text-lg font-bold text-gray-900">Exchange Offer</h4>
                                  <p className="text-gray-600">Exchange your old RO (any brand) and get up to ₹1000 off on your new purchase.</p>
                              </div>
                          </div>
                          <div className="flex gap-4">
                              <div className="flex-shrink-0 mt-1">
                                  <CheckCircle className="text-brand-600" size={24} />
                              </div>
                              <div>
                                  <h4 className="text-lg font-bold text-gray-900">Lifetime Service Support</h4>
                                  <p className="text-gray-600">We don't just sell; we maintain. Priority service for our direct customers.</p>
                              </div>
                          </div>
                      </div>
                      <div className="mt-8">
                          <a href={phoneLink}>
                              <Button className="font-bold">Book Your RO Now</Button>
                          </a>
                      </div>
                  </div>
              </div>
          </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h3 className="text-3xl font-bold text-center mb-12">Happy Customers</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {[
                      {
                          text: "I was planning to buy Kent but saw this offer. The water taste is exactly the same, and I saved 10,000 rupees. Installation was done the same day.",
                          author: "Manish Gupta",
                          loc: "Ghaziabad"
                      },
                      {
                          text: "The copper water feature is real. I can feel the difference in taste. Very happy with the product and the service.",
                          author: "Sneha Reddy",
                          loc: "Noida Extension"
                      },
                      {
                          text: "Ordered for my office. The 12L tank is very useful. The technician explained everything very well.",
                          author: "Vikram Singh",
                          loc: "South Delhi"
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
              <h2 className="text-3xl font-bold mb-4">Don't Miss This Offer!</h2>
              <p className="text-brand-100 mb-8 text-lg">Limited stock available at this price.</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a href={phoneLink} className="bg-white text-brand-600 px-8 py-3 rounded-md font-bold text-lg hover:bg-gray-100 transition-colors">
                      Call {content.phone}
                  </a>
                  <a href={waLink} className="bg-green-500 text-white px-8 py-3 rounded-md font-bold text-lg hover:bg-green-600 transition-colors flex items-center justify-center gap-2">
                     <MessageCircle size={20} /> Order on WhatsApp
                  </a>
              </div>
          </div>
      </section>

      <footer className="bg-gray-900 text-gray-400 py-8 text-center text-sm">
          <div className="max-w-7xl mx-auto px-4">
            <p className="mb-4 text-xs text-gray-500">* 1 Year Warranty on Electrical Parts</p>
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