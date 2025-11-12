// --- Imports Essentiels ---

// StrictMode est un outil de dév de React.
// Il ns aide à détecter les problèmes potentiels (comme des avertissements ou des erreurs)
// pendant que nous codons, pour améliorer la qualité du code. Il n'a aucun impact en production.
import { StrictMode } from 'react';

// createRoot vient de 'react-dom/client'. C'est la méthode moderne (pour React 18 et plus)
// pour démarrer une application React. Elle nous indique où React doit commencer à gérer l'interface utilisateur
// dans notre page HTML.
import { createRoot } from 'react-dom/client';

// Ce fichier importe les styles CSS globaux pour toute l'application.
// Pour notre projet, nous l'avons laissé vide pour un contrôle total sur le style.
import './index.css';

// Voici notre composant principal (<App />). C'est le "point de départ" de toute notre interface.
// Toute la structure de l'application (navigation, différentes pages, logique principale)
// est organisée et rendue à partir de ce composant.
import App from './App.jsx';

// --- Processus de Rendu ---

// Ici, nous disons à React de créer une "racine de rendu" (le point de montage).
// document.getElementById('root') cible l'élément <div id="root"> dans notre fichier 'public/index.html'.
// C'est là que React va insérer et gérer l'interface de notre application.
createRoot(document.getElementById('root')).render(
  // Nous enveloppons notre application dans <StrictMode> pour les vérifications de développement.
  <StrictMode>
    <App /> {/* Notre composant principal est rendu ici. Tout part de là ! */}
  </StrictMode>,
);

// --- Notes pour le Carnet (Présentation le Jour J) ---
// *   Rôle : Le VRAI point de démarrage de notre application React.
// *   Lien HTML/JS : Connecte notre code React au navigateur en le rendant dans le <div id="root"> de index.html.
// *   createRoot : C'est la fonction clé de React 18+ pour initialiser et monter l'app.
// *   App Component : C'est la "tête" de notre application, qui orchestre toutes les autres pages et composants.
// *   StrictMode : Uniquement pour le développement, pour nous aider à écrire un code React de meilleure qualité.