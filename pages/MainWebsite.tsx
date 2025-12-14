import React from 'react';
import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { ContactForm } from '../components/ContactForm';
import { Button } from '../components/Button';
import { FloatingCTA } from '../components/FloatingCTA';
import { CheckCircle, Wrench, Settings, Droplets, ShieldCheck, MapPin, Star, Phone, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useContent } from '../context/ContentContext';

export const MainWebsite: React.FC = () => {
  const { content } = useContent();
  const phoneLink = `tel:${content.phone.replace(/\s/g, '')}`;
  const waLink = `https://wa.me/${content.whatsapp}`;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      <Header />
      
      {/* Hero Section */}
      <section id="home" className="relative bg-brand-900 text-white">
        <div className="absolute inset-0 z-0 opacity-20">
           <img 
            src="https://images.unsplash.com/photo-1521651201144-634f46691865?q=80&w=2070&auto=format&fit=crop" 
            alt="" 
            className="w-full h-full object-cover"
           />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 flex flex-col md:flex-row items-center gap-10">
          <div className="md:w-1/2 space-y-6 text-center md:text-left">
            <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight leading-tight">
              Best RO Service in Delhi NCR @ <span className="text-yellow-400">₹{content.servicePrice}</span>
            </h1>
            <p className="text-lg md:text-xl text-brand-100 font-medium">
              Expert Water Purifier Repair, Installation & AMC. Serving Noida, Ghaziabad, Gurgaon & Delhi.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start pt-4">
              <a href={phoneLink} className="w-full sm:w-auto">
                <Button variant="secondary" className="w-full font-bold">Call Now for Service</Button>
              </a>
              <a href={waLink} target="_blank" rel="noreferrer" className="w-full sm:w-auto">
                <Button variant="whatsapp" className="w-full font-bold">Book on WhatsApp</Button>
              </a>
            </div>
          </div>
          <div className="md:w-1/2 hidden md:block">
            <img 
              src="https://images.unsplash.com/photo-1564419320461-6870880221ad?q=80&w=1887&auto=format&fit=crop" 
              alt="Aquafresh RO Service Offer Delhi NCR" 
              className="rounded-lg shadow-2xl border-4 border-white/20 w-full object-cover max-h-[400px]"
            />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">About Aquafresh RO Shop</h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            Aquafresh RO Shop by FLOWLIFE RO is your trusted partner for <span className="font-bold text-brand-600">RO service in Delhi NCR</span>. We specialize in water purifier repair, installation, and maintenance for all major brands including Kent, Aquaguard, and Aquafresh. With over <span className="font-bold text-brand-600">5000+ satisfied customers</span>, we ensure safe drinking water for households in Noida, Ghaziabad, Faridabad, and Gurgaon.
          </p>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">Our RO Services</h2>
            <p className="mt-2 text-gray-600">Comprehensive water purifier solutions at your doorstep</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Service 1 */}
            <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow border-t-4 border-brand-500">
              <div className="w-12 h-12 bg-brand-100 text-brand-600 rounded-full flex items-center justify-center mb-4">
                <Droplets size={24} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">RO Service @ ₹{content.servicePrice}</h3>
              <ul className="text-gray-600 space-y-2 text-sm">
                <li className="flex items-center gap-2"><CheckCircle size={14} className="text-green-500"/> Doorstep RO Service</li>
                <li className="flex items-center gap-2"><CheckCircle size={14} className="text-green-500"/> Filter Cleaning</li>
                <li className="flex items-center gap-2"><CheckCircle size={14} className="text-green-500"/> TDS Adjustment</li>
              </ul>
            </div>

            {/* Service 2 */}
            <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow border-t-4 border-brand-500">
              <div className="w-12 h-12 bg-brand-100 text-brand-600 rounded-full flex items-center justify-center mb-4">
                <Wrench size={24} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">RO Repair Services</h3>
              <ul className="text-gray-600 space-y-2 text-sm">
                <li className="flex items-center gap-2"><CheckCircle size={14} className="text-green-500"/> Pump & Motor Repair</li>
                <li className="flex items-center gap-2"><CheckCircle size={14} className="text-green-500"/> Membrane Replacement</li>
                <li className="flex items-center gap-2"><CheckCircle size={14} className="text-green-500"/> All Brands Supported</li>
              </ul>
            </div>

             {/* Service 3 */}
             <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow border-t-4 border-brand-500">
              <div className="w-12 h-12 bg-brand-100 text-brand-600 rounded-full flex items-center justify-center mb-4">
                <Settings size={24} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Installation</h3>
              <ul className="text-gray-600 space-y-2 text-sm">
                <li className="flex items-center gap-2"><CheckCircle size={14} className="text-green-500"/> New RO Installation</li>
                <li className="flex items-center gap-2"><CheckCircle size={14} className="text-green-500"/> Re-installation / Shifting</li>
                <li className="flex items-center gap-2"><CheckCircle size={14} className="text-green-500"/> Wall Mounting</li>
              </ul>
            </div>

             {/* Service 4 */}
             <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow border-t-4 border-brand-500">
              <div className="w-12 h-12 bg-brand-100 text-brand-600 rounded-full flex items-center justify-center mb-4">
                <ShieldCheck size={24} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">RO AMC Plans</h3>
              <ul className="text-gray-600 space-y-2 text-sm">
                <li className="flex items-center gap-2"><CheckCircle size={14} className="text-green-500"/> Annual Maintenance</li>
                <li className="flex items-center gap-2"><CheckCircle size={14} className="text-green-500"/> Free Filter Changes</li>
                <li className="flex items-center gap-2"><CheckCircle size={14} className="text-green-500"/> Priority Support</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Offer Section */}
      <section id="offer" className="py-16 bg-brand-50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col md:flex-row">
            <div className="md:w-1/2 bg-brand-600 p-8 md:p-12 text-white flex flex-col justify-center">
              <span className="inline-block bg-yellow-400 text-brand-900 text-xs font-bold px-3 py-1 rounded-full w-max mb-4 uppercase tracking-wide">Best Selling RO</span>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Aquafresh Omega Pro Copper RO @ ₹{content.newROPrice}</h2>
              <p className="text-brand-100 mb-6 text-lg">Luxury Edition: Experience the health benefits of copper-infused alkaline water. Best RO purifier for home use.</p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-2"><CheckCircle className="text-yellow-400" size={20}/> 12L Storage Tank</li>
                <li className="flex items-center gap-2"><CheckCircle className="text-yellow-400" size={20}/> Zinc + Copper + Alkaline Technology</li>
                <li className="flex items-center gap-2"><CheckCircle className="text-yellow-400" size={20}/> Free Delivery in Delhi NCR</li>
                <li className="flex items-center gap-2"><CheckCircle className="text-yellow-400" size={20}/> 1 Year Electrical Parts Warranty</li>
              </ul>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href={`${waLink}?text=I%20want%20to%20order%20Copper%20RO%20@%20${content.newROPrice}`} target="_blank" rel="noreferrer">
                    <Button variant="whatsapp" fullWidth className="md:w-auto font-bold text-lg">Order Copper RO Now</Button>
                </a>
                <Link to="/buy-new-ro">
                     <Button variant="secondary" fullWidth className="md:w-auto font-bold text-lg bg-white text-brand-600 hover:bg-brand-50">View Details</Button>
                </Link>
              </div>
            </div>
            <div className="md:w-1/2 h-96 md:h-auto relative bg-gray-900 flex items-center justify-center p-4">
              <img 
                src="https://images.unsplash.com/photo-1548839140-29a749e1cf4d?q=80&w=1888&auto=format&fit=crop" 
                alt="Aquafresh Copper RO Water Purifier" 
                className="w-full h-full object-cover rounded-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <h2 className="text-3xl font-bold text-gray-900 text-center mb-10">Why Choose Us for RO Service?</h2>
           <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              {[
                "Same-day Technician Visit",
                "Genuine Spare Parts",
                "Affordable Service Charges",
                "All RO Brands Repaired",
                "5000+ Happy Customers",
                "Quick Response Time"
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-3 p-4 bg-gray-50 rounded-lg">
                  <CheckCircle className="text-brand-600 flex-shrink-0" size={20} />
                  <span className="font-medium text-gray-800">{item}</span>
                </div>
              ))}
           </div>
        </div>
      </section>

      {/* Service Area */}
      <section className="py-12 bg-gray-900 text-white text-center">
        <div className="max-w-5xl mx-auto px-4">
          <div className="flex justify-center mb-4">
            <MapPin size={32} className="text-brand-400" />
          </div>
          <h2 className="text-2xl font-bold mb-6">Serving All Locations in Delhi NCR</h2>
          <p className="text-gray-400 mb-6">We provide fast RO repair and service in your locality.</p>
          <div className="flex flex-wrap justify-center gap-4">
            {['South Delhi', 'West Delhi', 'Noida Sector 18', 'Noida Extension', 'Ghaziabad', 'Indirapuram', 'Gurgaon DLF', 'Faridabad', 'Dwarka', 'Rohini'].map((area) => (
              <span key={area} className="px-4 py-2 bg-gray-800 rounded-full border border-gray-700 text-brand-100 text-sm">
                {area}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-16 bg-brand-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-10">Customer Reviews</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Rahul Singh", loc: "Noida", text: "Best RO service in Noida! The technician arrived within 2 hours and fixed the leakage instantly. Highly recommended." },
              { name: "Priya Sharma", loc: "Delhi", text: "Bought the Aquafresh Copper RO for my home. The water taste is amazing and the price was unbeatable." },
              { name: "Amit Verma", loc: "Gurgaon", text: "Very professional RO repair service. Genuine spare parts used. I use their AMC service and I am tension free." }
            ].map((t, i) => (
              <div key={i} className="bg-white p-6 rounded-xl shadow-sm">
                <div className="flex text-yellow-400 mb-2">
                  {[...Array(5)].map((_, j) => <Star key={j} size={16} fill="currentColor" />)}
                </div>
                <p className="text-gray-600 mb-4 italic">"{t.text}"</p>
                <div>
                  <p className="font-bold text-gray-900">{t.name}</p>
                  <p className="text-sm text-gray-500">{t.loc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Contact Us for RO Service</h2>
              <p className="text-gray-600 mb-8">Ready for pure water? Fill out the form or contact us directly for repair, installation or new RO purchase.</p>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="bg-brand-100 p-3 rounded-full text-brand-600">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">Phone</h3>
                    <a href={phoneLink} className="text-brand-600 hover:underline">{content.phone}</a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-green-100 p-3 rounded-full text-green-600">
                    <MessageCircle size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">WhatsApp</h3>
                    <a href={waLink} className="text-green-600 hover:underline">Chat with us</a>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-gray-100 p-3 rounded-full text-gray-600">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">Service Areas</h3>
                    <p className="text-gray-600">Delhi, Noida, Ghaziabad, Gurgaon, Faridabad, Greater Noida</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <FloatingCTA />
    </div>
  );
};