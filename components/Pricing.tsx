
import React from 'react';
import { SERVICES } from '../constants';

const Pricing: React.FC = () => {
  return (
    <section id="pricing" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-blue-600 font-bold tracking-wider uppercase text-sm mb-2">Pricing Guide</h2>
          <p className="text-3xl md:text-4xl font-extrabold text-gray-900">Transparent & Affordable Rates</p>
          <p className="mt-4 text-gray-500 max-w-2xl mx-auto">Prices listed are starting estimates. Actual costs may vary based on materials and complexity. We always provide a firm quote before starting any work.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
           {/* Popular Plan */}
           <div className="border border-gray-100 rounded-3xl p-8 flex flex-col hover:shadow-xl transition-shadow">
              <h4 className="text-xl font-bold mb-2">Basic Maintenance</h4>
              <div className="flex items-baseline mb-6">
                 <span className="text-4xl font-bold text-gray-900">RWF 15K</span>
                 <span className="text-gray-500 ml-2">/ starting</span>
              </div>
              <ul className="space-y-4 mb-8 flex-1">
                 <li className="flex items-center text-gray-600">
                    <i className="fa-solid fa-circle-check text-green-500 mr-2"></i>
                    Minor Leak Repair
                 </li>
                 <li className="flex items-center text-gray-600">
                    <i className="fa-solid fa-circle-check text-green-500 mr-2"></i>
                    Faucet Tightening
                 </li>
                 <li className="flex items-center text-gray-600">
                    <i className="fa-solid fa-circle-check text-green-500 mr-2"></i>
                    System Inspection
                 </li>
              </ul>
              <a href="#booking" className="w-full py-3 bg-gray-900 text-white text-center rounded-xl font-bold hover:bg-black transition-colors">Select Plan</a>
           </div>

           {/* Professional Plan */}
           <div className="bg-blue-600 rounded-3xl p-8 flex flex-col text-white shadow-2xl scale-105 transform">
              <div className="bg-blue-500 w-max px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest mb-4">Most Popular</div>
              <h4 className="text-xl font-bold mb-2">Standard Installation</h4>
              <div className="flex items-baseline mb-6">
                 <span className="text-4xl font-bold">RWF 25K</span>
                 <span className="opacity-70 ml-2">/ starting</span>
              </div>
              <ul className="space-y-4 mb-8 flex-1">
                 <li className="flex items-center">
                    <i className="fa-solid fa-circle-check text-blue-200 mr-2"></i>
                    Toilet/Sink Installation
                 </li>
                 <li className="flex items-center">
                    <i className="fa-solid fa-circle-check text-blue-200 mr-2"></i>
                    Drain Unblocking
                 </li>
                 <li className="flex items-center">
                    <i className="fa-solid fa-circle-check text-blue-200 mr-2"></i>
                    Full Bathroom Checkup
                 </li>
                 <li className="flex items-center">
                    <i className="fa-solid fa-circle-check text-blue-200 mr-2"></i>
                    1 Month Warranty
                 </li>
              </ul>
              <a href="#booking" className="w-full py-3 bg-white text-blue-600 text-center rounded-xl font-bold hover:bg-blue-50 transition-colors">Book Now</a>
           </div>

           {/* Premium Plan */}
           <div className="border border-gray-100 rounded-3xl p-8 flex flex-col hover:shadow-xl transition-shadow">
              <h4 className="text-xl font-bold mb-2">Emergency & Large Jobs</h4>
              <div className="flex items-baseline mb-6">
                 <span className="text-4xl font-bold text-gray-900">RWF 50K+</span>
                 <span className="text-gray-500 ml-2">/ project</span>
              </div>
              <ul className="space-y-4 mb-8 flex-1">
                 <li className="flex items-center text-gray-600">
                    <i className="fa-solid fa-circle-check text-green-500 mr-2"></i>
                    24/7 Immediate Response
                 </li>
                 <li className="flex items-center text-gray-600">
                    <i className="fa-solid fa-circle-check text-green-500 mr-2"></i>
                    Full Pipe Relocation
                 </li>
                 <li className="flex items-center text-gray-600">
                    <i className="fa-solid fa-circle-check text-green-500 mr-2"></i>
                    Industrial Plumbing
                 </li>
              </ul>
              <a href="#booking" className="w-full py-3 bg-gray-900 text-white text-center rounded-xl font-bold hover:bg-black transition-colors">Get A Quote</a>
           </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
