
import React from 'react';
import { BLOG_POSTS } from '../constants';

const Blog: React.FC = () => {
  return (
    <section id="blog" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <h2 className="text-blue-600 font-bold tracking-wider uppercase text-sm mb-2">Plumbing Insights</h2>
            <p className="text-3xl md:text-4xl font-extrabold text-gray-900">Tips from the Experts</p>
          </div>
          <a href="#" className="mt-4 md:mt-0 text-blue-600 font-bold hover:underline flex items-center">
            View All Articles <i className="fa-solid fa-arrow-right ml-2 text-sm"></i>
          </a>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {BLOG_POSTS.map(post => (
            <div key={post.id} className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-shadow group">
              <div className="h-64 overflow-hidden relative">
                <img src={post.image} alt={post.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute top-4 left-4 bg-white px-4 py-1 rounded-full text-xs font-bold text-blue-600 shadow-sm">
                  Plumbing Tips
                </div>
              </div>
              <div className="p-8">
                <div className="text-gray-400 text-xs font-semibold mb-3 uppercase tracking-widest">{post.date}</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors">{post.title}</h3>
                <p className="text-gray-600 mb-6">{post.excerpt}</p>
                <a href="#" className="inline-flex items-center text-blue-600 font-bold">
                  Read More <i className="fa-solid fa-chevron-right ml-2 text-xs"></i>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;
