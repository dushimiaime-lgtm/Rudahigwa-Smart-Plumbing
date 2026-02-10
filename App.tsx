
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import BookingForm from './components/BookingForm';
import Testimonials from './components/Testimonials';
import Pricing from './components/Pricing';
import Gallery from './components/Gallery';
import Blog from './components/Blog';
import Footer from './components/Footer';
import AIAssistant from './components/AIAssistant';
import { BUSINESS_INFO } from './constants';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <main>
        <Hero />
        
        {/* About Section Integrated */}
        <section id="about" className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="relative">
                <div className="rounded-3xl overflow-hidden shadow-2xl">
                  <img src="https://picsum.photos/seed/kigalijob/800/600" alt="Kigali Projects" className="w-full h-auto" />
                </div>
                <div className="absolute -top-6 -right-6 w-32 h-32 bg-blue-600 rounded-full flex items-center justify-center text-white text-center p-4 border-8 border-white shadow-xl">
                  <div>
                    <span className="text-2xl font-bold block leading-none">5+</span>
                    <span className="text-[10px] font-semibold uppercase">Years Exp</span>
                  </div>
                </div>
              </div>
              <div>
                <h2 className="text-blue-600 font-bold tracking-wider uppercase text-sm mb-2">About Us</h2>
                <h3 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6">Your Number One Choice for Professional Service</h3>
                <p className="text-lg text-gray-600 mb-6">
                  {BUSINESS_INFO.name} is dedicated to providing high-quality plumbing solutions throughout Kigali. 
                  With a commitment to rapid response and professional craftsmanship, we've built a reputation as 
                  the most reliable plumbing team in the city.
                </p>
                <div className="grid grid-cols-2 gap-6 mb-8">
                  <div className="flex items-center space-x-3">
                    <div className="bg-blue-100 p-2 rounded-lg text-blue-600">
                      <i className="fa-solid fa-user-shield"></i>
                    </div>
                    <span className="font-semibold text-gray-800">Licensed Pro</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="bg-blue-100 p-2 rounded-lg text-blue-600">
                      <i className="fa-solid fa-clock-rotate-left"></i>
                    </div>
                    <span className="font-semibold text-gray-800">24/7 Service</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="bg-blue-100 p-2 rounded-lg text-blue-600">
                      <i className="fa-solid fa-handshake"></i>
                    </div>
                    <span className="font-semibold text-gray-800">Reliable</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="bg-blue-100 p-2 rounded-lg text-blue-600">
                      <i className="fa-solid fa-money-check-dollar"></i>
                    </div>
                    <span className="font-semibold text-gray-800">Fair Prices</span>
                  </div>
                </div>
                <a href="#booking" className="text-blue-600 font-bold inline-flex items-center hover:translate-x-1 transition-transform">
                  Learn more about our team <i className="fa-solid fa-arrow-right ml-2"></i>
                </a>
              </div>
            </div>
          </div>
        </section>

        <Services />
        <Pricing />
        <BookingForm />
        <Gallery />
        <Testimonials />
        <Blog />
      </main>

      <Footer />
      
      {/* Smart Assistant Widget */}
      <AIAssistant />

      {/* Floating Action Buttons for Mobile */}
      <div className="md:hidden fixed bottom-6 left-6 z-50 flex flex-col space-y-4">
        <a 
          href={`tel:${BUSINESS_INFO.phone}`} 
          className="w-14 h-14 bg-blue-600 text-white rounded-full flex items-center justify-center shadow-2xl border-2 border-white"
        >
          <i className="fa-solid fa-phone text-xl"></i>
        </a>
        <a 
          href={`https://wa.me/${BUSINESS_INFO.whatsapp.replace('+', '')}`} 
          className="w-14 h-14 bg-green-500 text-white rounded-full flex items-center justify-center shadow-2xl border-2 border-white"
        >
          <i className="fa-brands fa-whatsapp text-2xl"></i>
        </a>
      </div>
    </div>
  );
};

export default App;
