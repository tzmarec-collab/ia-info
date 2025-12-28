import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Zap, Music, Mic } from 'lucide-react';
import { articles } from '../data/articles';

const Home: React.FC = () => {
  const featuredArticles = articles.slice(0, 3);

  return (
    <div className="bg-dark-900 min-h-screen">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32 relative z-10">
          <div className="text-center">
            <h1 className="text-4xl tracking-tight font-display font-extrabold text-white sm:text-5xl md:text-6xl">
              <span className="block">Créez le futur de la musique</span>
              <span className="block text-primary-500">avec l'Intelligence Artificielle</span>
            </h1>
            <p className="mt-3 max-w-md mx-auto text-base text-gray-300 sm:text-lg md:mt-5 md:text-xl md:max-w-3xl">
              Maîtrisez les outils de clonage vocal, générez des beats infinis et optimisez votre workflow. Le guide ultime pour les producteurs et rappeurs 2.0.
            </p>
            <div className="mt-10 max-w-sm mx-auto sm:max-w-none sm:flex sm:justify-center gap-4">
              <Link to="/resources" className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 md:py-4 md:text-lg md:px-10 transition">
                Télécharger des Presets
              </Link>
              <Link to="/blog" className="mt-3 sm:mt-0 w-full flex items-center justify-center px-8 py-3 border border-dark-700 text-base font-medium rounded-md text-primary-400 bg-dark-800 hover:bg-dark-700 md:py-4 md:text-lg md:px-10 transition">
                Lire les tutoriels
              </Link>
            </div>
          </div>
        </div>
        {/* Background decorative blob */}
        <div className="absolute top-0 left-1/2 w-full -translate-x-1/2 h-full overflow-hidden -z-10 opacity-20 pointer-events-none">
           <div className="absolute top-[-10%] left-[20%] w-[500px] h-[500px] bg-primary-600 rounded-full blur-[120px]"></div>
           <div className="absolute bottom-[-10%] right-[20%] w-[400px] h-[400px] bg-purple-600 rounded-full blur-[100px]"></div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="py-16 bg-dark-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 bg-dark-900 rounded-xl border border-dark-700 hover:border-primary-500 transition duration-300">
              <Mic className="h-10 w-10 text-primary-500 mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">Clonage Vocal</h3>
              <p className="text-gray-400">Apprenez à utiliser RVC et les modèles IA pour transformer votre voix ou créer des maquettes réalistes.</p>
            </div>
            <div className="p-6 bg-dark-900 rounded-xl border border-dark-700 hover:border-primary-500 transition duration-300">
              <Music className="h-10 w-10 text-primary-500 mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">Beatmaking Assisté</h3>
              <p className="text-gray-400">Générez des mélodies, des drums et des samples uniques libres de droits pour vos productions.</p>
            </div>
            <div className="p-6 bg-dark-900 rounded-xl border border-dark-700 hover:border-primary-500 transition duration-300">
              <Zap className="h-10 w-10 text-primary-500 mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">Workflow Rapide</h3>
              <p className="text-gray-400">De l'idée au master final en un temps record grâce aux outils de mixage et mastering IA.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Latest Articles */}
      <div className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl font-display font-bold text-white">Derniers Articles</h2>
            <p className="mt-2 text-gray-400">Restez à jour sur la tech musicale.</p>
          </div>
          <Link to="/blog" className="hidden sm:flex items-center text-primary-400 hover:text-primary-300 transition">
            Voir tout le blog <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredArticles.map((article) => (
            <div key={article.id} className="flex flex-col rounded-lg overflow-hidden bg-dark-800 border border-dark-700 hover:border-primary-500/50 transition duration-300 group">
              <div className="flex-shrink-0 relative h-48 w-full overflow-hidden">
                <img className="h-full w-full object-cover transform group-hover:scale-105 transition duration-500" src={article.coverImage} alt={article.title} />
                <div className="absolute top-4 left-4 bg-primary-600 text-xs font-bold px-2 py-1 rounded text-white uppercase tracking-wide">
                  {article.category}
                </div>
              </div>
              <div className="flex-1 p-6 flex flex-col justify-between">
                <div className="flex-1">
                  <p className="text-sm font-medium text-primary-400 mb-2">{article.date}</p>
                  <Link to={`/blog/${article.slug}`} className="block mt-2">
                    <p className="text-xl font-semibold text-white group-hover:text-primary-400 transition">{article.title}</p>
                    <p className="mt-3 text-base text-gray-400 line-clamp-3">{article.excerpt}</p>
                  </Link>
                </div>
                <div className="mt-6">
                  <Link to={`/blog/${article.slug}`} className="text-sm font-semibold text-white hover:text-primary-400 flex items-center transition">
                    Lire l'article <ArrowRight className="ml-1 h-3 w-3" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-10 sm:hidden text-center">
             <Link to="/blog" className="text-primary-400 hover:text-primary-300 font-medium">Voir tous les articles &rarr;</Link>
        </div>
      </div>
    </div>
  );
};

export default Home;