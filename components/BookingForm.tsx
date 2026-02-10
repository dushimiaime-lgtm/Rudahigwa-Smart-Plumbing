
import React, { useState } from 'react';
import { SERVICES, BUSINESS_INFO } from '../constants';

const BookingForm: React.FC = () => {
  const [formData, setFormData] = useState({
    serviceId: SERVICES[0].id,
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    details: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    console.log("Booking Submitted:", formData);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section id="booking" className="py-20 bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
          <div className="md:flex">
            <div className="md:w-1/3 bg-blue-600 p-8 md:p-12 text-white">
              <h3 className="text-2xl font-bold mb-6">Book an Appointment</h3>
              <p className="mb-8 opacity-80">Choose your preferred date and time, and we'll confirm within 15 minutes.</p>
              
              <ul className="space-y-6">
                <li className="flex items-start">
                  <i className="fa-solid fa-clock mt-1 mr-4"></i>
                  <div>
                    <p className="font-bold">Available 24/7</p>
                    <p className="text-sm opacity-70 text-blue-100">Round the clock emergency service</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <i className="fa-solid fa-shield-check mt-1 mr-4"></i>
                  <div>
                    <p className="font-bold">No Hidden Costs</p>
                    <p className="text-sm opacity-70 text-blue-100">Transparent pricing and quotes</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <i className="fa-solid fa-location-dot mt-1 mr-4"></i>
                  <div>
                    <p className="font-bold">Kigali Wide</p>
                    <p className="text-sm opacity-70 text-blue-100">Serving all sectors in Kigali</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="md:w-2/3 p-8 md:p-12">
              {submitted ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6">
                    <i className="fa-solid fa-check text-4xl text-green-600"></i>
                  </div>
                  <h4 className="text-2xl font-bold text-gray-900 mb-2">Booking Received!</h4>
                  <p className="text-gray-600">We will call you shortly to confirm your appointment at {formData.time} on {formData.date}.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1">Service Required</label>
                      <select
                        required
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                        value={formData.serviceId}
                        onChange={(e) => setFormData({...formData, serviceId: e.target.value})}
                      >
                        {SERVICES.map(s => <option key={s.id} value={s.id}>{s.title}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1">Full Name</label>
                      <input
                        required
                        type="text"
                        placeholder="John Doe"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1">Phone Number</label>
                      <input
                        required
                        type="tel"
                        placeholder="079..."
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1">Email (Optional)</label>
                      <input
                        type="email"
                        placeholder="email@example.com"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1">Preferred Date</label>
                      <input
                        required
                        type="date"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                        value={formData.date}
                        onChange={(e) => setFormData({...formData, date: e.target.value})}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-1">Preferred Time</label>
                      <input
                        required
                        type="time"
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                        value={formData.time}
                        onChange={(e) => setFormData({...formData, time: e.target.value})}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Problem Details</label>
                    <textarea
                      rows={3}
                      placeholder="Describe the leak, blockage, or installation needed..."
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
                      value={formData.details}
                      onChange={(e) => setFormData({...formData, details: e.target.value})}
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 shadow-lg transform active:scale-95 transition-all"
                  >
                    Confirm Booking
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookingForm;
