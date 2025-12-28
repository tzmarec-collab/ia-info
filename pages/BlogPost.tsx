import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { articles } from '../data/articles';
import { ArrowLeft, Share2 } from 'lucide-react';

const BlogPost: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const article = articles.find((a) => a.slug === slug);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  // SEO Management
  useEffect(() => {
    if (article) {
      // Update Title
      document.title = `${article.title} - FlowIA`;

      // Update Meta Description
      let metaDesc = document.querySelector('meta[name="description"]');
      if (!metaDesc) {
        metaDesc = document.createElement('meta');
        metaDesc.setAttribute('name', 'description');
        document.head.appendChild(metaDesc);
      }
      metaDesc.setAttribute('content', article.metaDescription);

      // Update Meta Keywords
      let metaKeywords = document.querySelector('meta[name="keywords"]');
      if (!metaKeywords) {
        metaKeywords = document.createElement('meta');
        metaKeywords.setAttribute('name', 'keywords');
        document.head.appendChild(metaKeywords);
      }
      metaKeywords.setAttribute('content', article.keywords);
    }
  }, [article]);

  if (!article) {
    return (
      <div className="min-h-screen bg-dark-900 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl text-white font-bold">Article non trouvé</h2>
          <Link to="/blog" className="mt-4 text-primary-400 hover:text-primary-300 inline-block">Retour au blog</Link>
        </div>
      </div>
    );
  }

  return (
    <article className="bg-dark-900 min-h-screen">
      {/* Header */}
      <div className="relative h-[400px] w-full">
        <img 
          src={article.coverImage} 
          alt={article.title} 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-dark-900/70 backdrop-blur-sm"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <span className="inline-block px-3 py-1 bg-primary-600 text-white text-xs font-bold rounded uppercase tracking-widest mb-4">
              {article.category}
            </span>
            <h1 className="text-3xl md:text-5xl font-display font-bold text-white mb-6 leading-tight">
              {article.title}
            </h1>
            <p className="text-gray-300 text-lg">{article.date}</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
        <Link to="/blog" className="inline-flex items-center text-gray-400 hover:text-white mb-8 transition">
          <ArrowLeft className="h-4 w-4 mr-2" /> Retour aux articles
        </Link>

        <div className="prose prose-invert prose-lg max-w-none">
          {article.content.map((block, index) => {
            switch (block.type) {
              case 'paragraph':
                return <p key={index} className="text-gray-300 mb-6 leading-relaxed">{block.text}</p>;
              case 'h2':
                return <h2 key={index} className="text-2xl font-bold text-white mt-10 mb-4 font-display">{block.text}</h2>;
              case 'h3':
                return <h3 key={index} className="text-xl font-bold text-primary-400 mt-8 mb-3">{block.text}</h3>;
              case 'list':
                return (
                  <ul key={index} className="list-disc pl-6 mb-6 text-gray-300 space-y-2">
                    {block.items.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                );
              case 'image':
                return (
                  <figure key={index} className="my-8">
                    <img src={block.src} alt={block.alt} className="w-full rounded-xl border border-dark-700 shadow-lg" />
                    {block.caption && <figcaption className="text-center text-sm text-gray-500 mt-2">{block.caption}</figcaption>}
                  </figure>
                );
              case 'cta':
                return (
                  <div key={index} className="my-10 p-8 bg-dark-800 rounded-xl border border-primary-500/30 text-center">
                    <h4 className="text-xl font-bold text-white mb-4">Prêt à passer au niveau supérieur ?</h4>
                    <Link to={block.link} className="inline-block px-8 py-3 bg-primary-600 text-white font-bold rounded-lg hover:bg-primary-700 transition transform hover:scale-105">
                      {block.text}
                    </Link>
                  </div>
                );
              default:
                return null;
            }
          })}
        </div>

        {/* Share Section */}
        <div className="mt-16 pt-8 border-t border-dark-700 flex justify-between items-center">
          <p className="text-gray-400 font-medium">Partager cet article</p>
          <div className="flex gap-4">
             <button className="p-2 rounded-full bg-dark-800 text-gray-300 hover:bg-primary-600 hover:text-white transition">
               <Share2 className="h-5 w-5" />
             </button>
          </div>
        </div>
      </div>
    </article>
  );
};

export default BlogPost;