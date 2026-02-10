
import React from 'react';
import { BUSINESS_INFO } from '../constants';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="lg:grid lg:grid-cols-2 lg:gap-8 items-center">
          <div className="mb-12 lg:mb-0">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-100 text-blue-700 font-semibold text-sm mb-6">
              <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse mr-2"></span>
              Emergency Plumber Available 24/7 in Kigali
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 leading-tight mb-6">
              Professional Plumbing <br />
              <span className="text-blue-600">Smart Solutions</span>
            </h1>
            <p className="text-lg text-gray-600 mb-8 max-w-xl">
              Reliable, affordable, and expert plumbing services for your home and business. 
              Certified professionals available round the clock to fix leaks, blocks, and installations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#booking"
                className="px-8 py-4 bg-blue-600 text-white text-center font-bold rounded-xl hover:bg-blue-700 shadow-xl transition-all transform hover:-translate-y-1"
              >
                Book Service Online
              </a>
              <a
                href={`tel:${BUSINESS_INFO.phone}`}
                className="px-8 py-4 bg-white text-blue-600 border-2 border-blue-600 text-center font-bold rounded-xl hover:bg-blue-50 transition-all"
              >
                Emergency Call
              </a>
            </div>
            <div className="mt-8 flex items-center space-x-4">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <img
                    key={i}
                    className="inline-block h-10 w-10 rounded-full ring-2 ring-white"
                    src={`https://i.pravatar.cc/150?u=${i}`}
                    alt="Reviewer"
                  />
                ))}
              </div>
              <div className="text-sm">
                <div className="flex text-yellow-400">
                  <i className="fa-solid fa-star"></i>
                  <i className="fa-solid fa-star"></i>
                  <i className="fa-solid fa-star"></i>
                  <i className="fa-solid fa-star"></i>
                  <i className="fa-solid fa-star"></i>
                </div>
                <p className="text-gray-500 font-medium">5.0 Rating (7+ Reviews)</p>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-w-5 aspect-h-4 rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://picsum.photos/seed/plumberhero/1200/900"
                alt="Plumber at work"
                className="object-cover w-full h-full"
              />
            </div>
            {/* Floating Card */}
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl hidden md:block">
              <div className="flex items-center space-x-4">
                <div className="bg-green-100 p-3 rounded-full">
                  <i className="fa-solid fa-check text-green-600 text-xl"></i>
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-900">30 Min Response</p>
                  <p className="text-xs text-gray-500">For Emergency Repairs</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Background Decor */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-blue-50 rounded-full mix-blend-multiply opacity-70 animate-blob filter blur-3xl"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-72 h-72 bg-indigo-50 rounded-full mix-blend-multiply opacity-70 animate-blob animation-delay-2000 filter blur-3xl"></div>
    </section>
  );
};

export default Hero;
