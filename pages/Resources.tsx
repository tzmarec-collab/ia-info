import React from 'react';
import { tools, presets } from '../data/resources';
import { Download, ExternalLink } from 'lucide-react';

const Resources: React.FC = () => {
  return (
    <div className="bg-dark-900 min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-3xl sm:text-4xl font-display font-bold text-white">Ressources & Outils</h1>
          <p className="mt-4 text-xl text-gray-400 max-w-2xl mx-auto">
            La boîte à outils indispensable pour le producteur IA. Logiciels, presets et prompts testés et approuvés.
          </p>
        </div>

        {/* Tools Section */}
        <div className="mb-20">
          <h2 className="text-2xl font-bold text-white mb-8 flex items-center">
            <span className="w-2 h-8 bg-primary-500 rounded mr-4"></span>
            Outils Recommandés
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tools.map((tool, index) => (
              <div key={index} className="bg-dark-800 p-6 rounded-xl border border-dark-700 hover:border-dark-500 transition shadow-lg">
                <div className="flex justify-between items-start mb-4">
                  <span className={`px-2 py-1 text-xs font-bold rounded uppercase ${
                    tool.price === 'Gratuit' ? 'bg-green-900 text-green-300' : 
                    tool.price === 'Payant' ? 'bg-red-900 text-red-300' : 'bg-yellow-900 text-yellow-300'
                  }`}>
                    {tool.price}
                  </span>
                  <span className="text-gray-500 text-xs uppercase font-medium">{tool.category}</span>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{tool.name}</h3>
                <p className="text-gray-400 mb-6 h-12">{tool.description}</p>
                <a 
                  href={tool.link} 
                  className="inline-flex items-center text-primary-400 hover:text-primary-300 font-medium transition"
                  onClick={(e) => e.preventDefault()} // Prevent real nav for demo
                >
                  Visiter le site <ExternalLink className="ml-2 h-4 w-4" />
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* Presets Section */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-8 flex items-center">
            <span className="w-2 h-8 bg-purple-500 rounded mr-4"></span>
            Presets & Téléchargements
          </h2>
          <div className="bg-dark-800 rounded-xl border border-dark-700 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-dark-700">
                <thead className="bg-dark-700/50">
                  <tr>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Nom</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Logiciel / Format</th>
                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-300 uppercase tracking-wider">Description</th>
                    <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-300 uppercase tracking-wider">Action</th>
                  </tr>
                </thead>
                <tbody className="bg-dark-800 divide-y divide-dark-700">
                  {presets.map((preset, index) => (
                    <tr key={index} className="hover:bg-dark-700/30 transition">
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-white">{preset.title}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400">{preset.software}</td>
                      <td className="px-6 py-4 text-sm text-gray-400">{preset.description}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <a href={preset.downloadLink} onClick={(e) => e.preventDefault()} className="text-primary-400 hover:text-primary-300 inline-flex items-center">
                          <Download className="h-4 w-4 mr-1" /> Télécharger
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Resources;