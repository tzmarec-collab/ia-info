import { Tool, Preset } from '../types';

export const tools: Tool[] = [
  { name: "RVC (Retrieval-based Voice Conversion)", description: "Le standard open-source pour le clonage de voix haute qualité.", category: "Voice", price: "Gratuit", link: "#" },
  { name: "Suno AI", description: "Génération de chansons complètes (paroles + musique) par prompt.", category: "Beat", price: "Freemium", link: "#" },
  { name: "Udio", description: "Concurrent direct de Suno avec une qualité audio impressionnante.", category: "Beat", price: "Freemium", link: "#" },
  { name: "Lalalai", description: "Séparation de sources (stems) pour extraire voix et instru.", category: "Mixing", price: "Payant", link: "#" },
  { name: "ChatGPT (Lyrics)", description: "Le meilleur assistant pour écrire des rimes et structurer des morceaux.", category: "Lyrics", price: "Gratuit", link: "#" },
  { name: "VoiceForge (Beta)", description: "Nouveau venu spécialisé dans les voix urbaines françaises.", category: "Voice", price: "Payant", link: "#" }
];

export const presets: Preset[] = [
  { title: "Pack Voix Drill FR", description: "3 modèles RVC entraînés sur des voix graves et agressives.", software: "RVC v2", downloadLink: "#" },
  { title: "Auto-Tune IA Chain", description: "Preset de mixage vocal pour Ableton utilisant des plugins IA.", software: "Ableton Live", downloadLink: "#" },
  { title: "Prompts Masterclass Rap", description: "PDF contenant 50 structures de prompts pour ChatGPT.", software: "PDF", downloadLink: "#" }
];