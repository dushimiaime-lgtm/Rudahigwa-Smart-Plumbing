
import React from 'react';
// Import BUSINESS_INFO to resolve the reference error in the WhatsApp link
import { SERVICES, BUSINESS_INFO } from '../constants';

const Services: React.FC = () => {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-blue-600 font-bold tracking-wider uppercase text-sm mb-2">Our Expertise</h2>
          <p className="text-3xl md:text-4xl font-extrabold text-gray-900">Comprehensive Plumbing Services</p>
          <div className="w-20 h-1.5 bg-blue-600 mx-auto mt-4 rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES.map((service) => (
            <div
              key={service.id}
              className="group p-8 bg-gray-50 rounded-3xl transition-all duration-300 hover:bg-white hover:shadow-2xl hover:-translate-y-2 border border-transparent hover:border-blue-100"
            >
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-600 transition-colors">
                <i className={`fa-solid ${service.icon} text-2xl text-blue-600 group-hover:text-white`}></i>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">{service.title}</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                {service.description}
              </p>
              <div className="flex items-center justify-between mt-auto">
                <span className="text-blue-600 font-bold">From {service.basePrice}</span>
                <a href="#booking" className="text-gray-400 group-hover:text-blue-600 transition-colors">
                  <i className="fa-solid fa-arrow-right"></i>
                </a>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-16 p-8 bg-blue-600 rounded-3xl flex flex-col md:flex-row items-center justify-between text-white shadow-xl">
           <div className="mb-6 md:mb-0 text-center md:text-left">
             <h4 className="text-2xl font-bold mb-2">Need a Custom Quote?</h4>
             <p className="opacity-90">Send us a photo of the problem on WhatsApp for an instant estimate.</p>
           </div>
           <a 
            href={`https://wa.me/${BUSINESS_INFO.whatsapp.replace('+', '')}`}
            className="px-8 py-3 bg-white text-blue-600 rounded-xl font-bold hover:bg-blue-50 transition-colors flex items-center"
           >
             <i className="fa-brands fa-whatsapp text-xl mr-2"></i>
             WhatsApp Estimate
           </a>
        </div>
      </div>
    </section>
  );
};

export default Services;
