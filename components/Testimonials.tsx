
import React from 'react';
import { REVIEWS } from '../constants';

const Testimonials: React.FC = () => {
  return (
    <section id="reviews" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-blue-600 font-bold tracking-wider uppercase text-sm mb-2">Success Stories</h2>
          <p className="text-3xl md:text-4xl font-extrabold text-gray-900">What Our Clients Say</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {REVIEWS.map((review) => (
            <div key={review.id} className="bg-gray-50 p-8 rounded-3xl relative">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <i className="fa-solid fa-quote-right text-6xl text-blue-600"></i>
              </div>
              <div className="flex text-yellow-400 mb-4">
                {[...Array(5)].map((_, i) => (
                  <i key={i} className={`fa-solid fa-star ${i < review.rating ? '' : 'text-gray-300'}`}></i>
                ))}
              </div>
              <p className="text-gray-700 italic mb-6 leading-relaxed">
                "{review.content}"
              </p>
              <div className="flex items-center">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold mr-4">
                  {review.author[0]}
                </div>
                <div>
                  <h4 className="font-bold text-gray-900">{review.author}</h4>
                  <p className="text-sm text-gray-500">{review.date} via {review.source}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex items-center space-x-2 bg-blue-50 px-6 py-3 rounded-full border border-blue-100">
            <img src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_\"G\"_Logo.svg" alt="Google" className="w-5 h-5" />
            <span className="font-bold text-gray-900">5.0 Overall Google Rating</span>
            <span className="text-gray-400">|</span>
            <a href="#" className="text-blue-600 font-bold hover:underline">Read All 7 Reviews</a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
