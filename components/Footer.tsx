
import React from 'react';
import { BUSINESS_INFO, SERVICES } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer id="contact" className="bg-slate-900 text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 lg:col-span-1">
            <a href="#home" className="flex items-center mb-6">
              <i className="fa-solid fa-sink text-blue-500 text-3xl mr-2"></i>
              <div>
                <span className="text-xl font-bold block leading-tight">RUDAHIGWA</span>
                <span className="text-sm font-semibold text-blue-400 tracking-wider">SMART PLUMBING</span>
              </div>
            </a>
            <p className="text-slate-400 mb-6 leading-relaxed">
              Your trusted partner for all plumbing needs in Kigali. Professionalism, punctuality, and quality guaranteed 24/7.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors">
                <i className="fa-brands fa-facebook-f"></i>
              </a>
              <a href="#" className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-blue-400 transition-colors">
                <i className="fa-brands fa-twitter"></i>
              </a>
              <a href="#" className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-pink-600 transition-colors">
                <i className="fa-brands fa-instagram"></i>
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 relative">
              Our Services
              <span className="absolute -bottom-2 left-0 w-10 h-1 bg-blue-600 rounded-full"></span>
            </h4>
            <ul className="space-y-4 text-slate-400">
              {SERVICES.map(s => (
                <li key={s.id}>
                  <a href="#services" className="hover:text-blue-400 transition-colors">{s.title}</a>
                </li>
              ))}
              <li><a href="#services" className="hover:text-blue-400 transition-colors">Emergency Repairs</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 relative">
              Contact Info
              <span className="absolute -bottom-2 left-0 w-10 h-1 bg-blue-600 rounded-full"></span>
            </h4>
            <ul className="space-y-4 text-slate-400">
              <li className="flex items-start">
                <i className="fa-solid fa-location-dot mt-1 mr-3 text-blue-500"></i>
                <span>{BUSINESS_INFO.address}, Kigali, Rwanda</span>
              </li>
              <li className="flex items-center">
                <i className="fa-solid fa-phone mr-3 text-blue-500"></i>
                <a href={`tel:${BUSINESS_INFO.phone}`} className="hover:text-white">{BUSINESS_INFO.phone}</a>
              </li>
              <li className="flex items-center">
                <i className="fa-brands fa-whatsapp mr-3 text-blue-500"></i>
                <a href={`https://wa.me/${BUSINESS_INFO.whatsapp}`} className="hover:text-white">WhatsApp Chat</a>
              </li>
              <li className="flex items-center">
                <i className="fa-solid fa-envelope mr-3 text-blue-500"></i>
                <span>{BUSINESS_INFO.email}</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 relative">
              Location
              <span className="absolute -bottom-2 left-0 w-10 h-1 bg-blue-600 rounded-full"></span>
            </h4>
            <div className="rounded-2xl overflow-hidden h-48 bg-slate-800">
               {/* Mock Map Placeholder */}
               <div className="w-full h-full flex items-center justify-center bg-slate-700 relative overflow-hidden">
                 <img src="https://picsum.photos/seed/kigalimap/400/300" className="w-full h-full object-cover opacity-30" alt="Map Area" />
                 <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4">
                    <i className="fa-solid fa-location-pin text-3xl text-red-500 mb-2"></i>
                    <p className="text-xs font-bold">{BUSINESS_INFO.address}, Kigali</p>
                    <a 
                      href="https://www.google.com/maps/search/?api=1&query=3346%2B9Q%20Kigali" 
                      target="_blank" 
                      className="mt-2 text-[10px] bg-blue-600 px-3 py-1 rounded-full uppercase tracking-tighter"
                    >
                      Open in Maps
                    </a>
                 </div>
               </div>
            </div>
          </div>
        </div>

        <div className="pt-10 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center text-slate-500 text-sm">
          <p>© {new Date().getFullYear()} {BUSINESS_INFO.name}. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
