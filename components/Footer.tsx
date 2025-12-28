import React from 'react';
import { Link } from 'react-router-dom';
import { Mic2, Twitter, Instagram, Github } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-dark-900 border-t border-dark-700 mt-12">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <Mic2 className="h-6 w-6 text-primary-500" />
              <span className="font-display font-bold text-lg text-white">FlowIA</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              La première plateforme francophone dédiée à l'utilisation de l'intelligence artificielle pour les créateurs de musique urbaine, pop et électronique.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-gray-300 tracking-wider uppercase mb-4">Navigation</h3>
            <ul className="space-y-3">
              <li><Link to="/blog" className="text-gray-400 hover:text-primary-400 text-sm">Tutoriels</Link></li>
              <li><Link to="/resources" className="text-gray-400 hover:text-primary-400 text-sm">Presets Gratuits</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-primary-400 text-sm">À propos</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-gray-300 tracking-wider uppercase mb-4">Légal</h3>
            <ul className="space-y-3">
              <li><span className="text-gray-400 text-sm cursor-pointer hover:text-white">Mentions Légales</span></li>
              <li><span className="text-gray-400 text-sm cursor-pointer hover:text-white">Politique de Confidentialité</span></li>
            </ul>
            <div className="flex space-x-6 mt-6">
              <a href="#" className="text-gray-400 hover:text-white"><Twitter className="h-5 w-5" /></a>
              <a href="#" className="text-gray-400 hover:text-white"><Instagram className="h-5 w-5" /></a>
              <a href="#" className="text-gray-400 hover:text-white"><Github className="h-5 w-5" /></a>
            </div>
          </div>
        </div>
        <div className="mt-8 border-t border-dark-700 pt-8 text-center">
          <p className="text-gray-500 text-sm">&copy; 2025 FlowIA. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;