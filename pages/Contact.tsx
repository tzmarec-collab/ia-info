import React, { useState } from 'react';
import { Mail, Send } from 'lucide-react';

const Contact: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    // Simulation of API call
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="bg-dark-900 min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          
          {/* About Section */}
          <div>
            <h1 className="text-3xl font-display font-bold text-white mb-6">À propos de FlowIA</h1>
            <div className="prose prose-invert">
              <p className="text-gray-300 text-lg leading-relaxed mb-6">
                FlowIA est né d'un constat simple : l'intelligence artificielle est en train de redéfinir la création musicale, mais les ressources francophones manquent cruellement.
              </p>
              <p className="text-gray-300 leading-relaxed mb-6">
                Notre mission est de démocratiser l'accès aux technologies comme le clonage vocal (RVC), la génération de beats (Suno, Udio) et le mixage assisté. Nous croyons que l'IA ne remplacera pas l'artiste, mais que l'artiste qui utilise l'IA remplacera celui qui ne l'utilise pas.
              </p>
              <div className="flex items-center gap-4 mt-8">
                 <div className="h-12 w-12 rounded-full bg-primary-600 flex items-center justify-center text-white font-bold text-xl">F</div>
                 <div>
                   <p className="text-white font-bold">L'équipe FlowIA</p>
                   <p className="text-gray-500 text-sm">Paris, France</p>
                 </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-dark-800 p-8 rounded-2xl border border-dark-700 shadow-xl">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
              <Mail className="h-6 w-6 text-primary-500" />
              Contactez-nous
            </h2>
            
            {submitted ? (
               <div className="bg-green-900/30 border border-green-500 text-green-300 p-4 rounded-lg text-center">
                 Merci ! Votre message a bien été envoyé. Nous vous répondrons sous 24h.
               </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-400 mb-2">Nom</label>
                  <input 
                    type="text" 
                    id="name" 
                    required 
                    className="w-full bg-dark-900 border border-dark-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary-500 transition"
                    placeholder="Votre nom"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-400 mb-2">Email</label>
                  <input 
                    type="email" 
                    id="email" 
                    required 
                    className="w-full bg-dark-900 border border-dark-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary-500 transition"
                    placeholder="vous@exemple.com"
                  />
                </div>
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-400 mb-2">Sujet</label>
                  <select 
                    id="subject" 
                    className="w-full bg-dark-900 border border-dark-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary-500 transition"
                  >
                    <option>Question générale</option>
                    <option>Partenariat / Sponsoring</option>
                    <option>Problème technique</option>
                    <option>Suggestion d'article</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-400 mb-2">Message</label>
                  <textarea 
                    id="message" 
                    rows={4} 
                    required 
                    className="w-full bg-dark-900 border border-dark-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary-500 transition"
                    placeholder="Comment pouvons-nous vous aider ?"
                  ></textarea>
                </div>
                <button 
                  type="submit" 
                  className="w-full flex items-center justify-center bg-primary-600 hover:bg-primary-700 text-white font-bold py-3 px-4 rounded-lg transition duration-200"
                >
                  Envoyer le message <Send className="ml-2 h-4 w-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;