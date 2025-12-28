import React from 'react';
import { Link } from 'react-router-dom';
import { articles } from '../data/articles';

const BlogList: React.FC = () => {
  return (
    <div className="bg-dark-900 min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-3xl sm:text-4xl font-display font-bold text-white">Le Blog IA Musique</h1>
          <p className="mt-4 text-xl text-gray-400">Tutoriels, actualités et astuces pour les producteurs modernes.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {articles.map((article) => (
            <article key={article.id} className="flex flex-col bg-dark-800 rounded-xl overflow-hidden border border-dark-700 hover:border-primary-500 transition duration-300">
              <Link to={`/blog/${article.slug}`} className="h-64 overflow-hidden relative group">
                <img 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition duration-500" 
                  src={article.coverImage} 
                  alt={article.title} 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-900/80 to-transparent opacity-60"></div>
              </Link>
              <div className="p-8 flex flex-col flex-1">
                <div className="flex items-center gap-4 text-sm mb-4">
                  <span className="text-primary-400 font-semibold uppercase tracking-wider">{article.category}</span>
                  <span className="text-gray-500">•</span>
                  <span className="text-gray-400">{article.date}</span>
                </div>
                <Link to={`/blog/${article.slug}`} className="block">
                  <h2 className="text-2xl font-bold text-white mb-4 hover:text-primary-400 transition">{article.title}</h2>
                  <p className="text-gray-400 mb-6 leading-relaxed">{article.excerpt}</p>
                </Link>
                <div className="mt-auto">
                   <Link 
                    to={`/blog/${article.slug}`} 
                    className="inline-flex items-center justify-center px-6 py-2 border border-dark-600 text-sm font-medium rounded-full text-white hover:bg-dark-700 hover:border-gray-500 transition"
                  >
                    Lire la suite
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BlogList;