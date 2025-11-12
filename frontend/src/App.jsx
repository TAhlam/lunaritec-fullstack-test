
// --- Imports Essentiels ---
import React from 'react';
// Imports clés de 'react-router-dom' pour gérer le routage (la navigation entre les pages) côté client.
// BrowserRouter : Fournit le contexte de routage à toute l'application.
// Routes : C'est le conteneur où l'on définit l'ensemble de nos routes.
// Route : Associe une URL spécifique à un composant React (qui devient la "page" affichée).
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// (NB: 'Link' et 'useNavigate' ne sont plus utilisés directement ici car ils sont dans Navbar.jsx et LoginPage.jsx.)

// Importe les composants qui représentent nos différentes pages d'interface utilisateur.
import LoginPage from './pages/LoginPage';
import HomePage from './pages/HomePage';
import TaskListPage from './pages/TaskListPage';

// Importe notre barre de navigation personnalisée.
// C'est dans ce composant que se trouve la logique d'affichage des liens et de déconnexion.
import Navbar from './components/Navbar'; // Le chemin est './components/Navbar' si Navbar.jsx est directement dans src/components.

// --- Composant Principal de l'Application ---
function App() {
  // La logique de vérification de l'authentification (comme l'accès au token),
  // la fonction de déconnexion (handleLogout), et l'utilisation du hook 'useNavigate'
  // ont été déplacées de ce composant vers le composant <Navbar />.
  // Prq ? Pour une meilleure organisation et pour respecter les règles de React Router
  // (les hooks de routage doivent être utilisés par des composants enfants du <Router>).
  // App.jsx se concentre ainsi sur sa responsabilité principale : la structure du routage.

  // --- Rendu du Composant ---
  return (
    // <Router> : C'est le composant le plus important ici. Il enveloppe toute notre application
    // pour activer le système de routage. Sans lui, les fonctions de navigation (comme <Link> ou useNavigate)
    // ne pourraient pas fonctionner.
    <Router>
      {/* <Navbar /> : Notre barre de navigation personnalisée. */}
      {/* Elle est placée ici pour être visible sur TOUTES les pages de l'application, */}
      {/* généralement en haut. Elle gère sa propre logique d'affichage (quels liens montrer) */}
      {/* et d'interaction (bouton de déconnexion). */}
      <Navbar />

      {/* <Routes> : C'est le conteneur où l'on déclare toutes les routes spécifiques de notre application. */}
      {/* React Router va chercher la première <Route> qui correspond à l'URL actuelle du navigateur. */}
      <Routes>
        {/* Route pour la page d'accueil. Affiche le composant <HomePage /> lorsque l'URL est '/'. */}
        <Route path="/" element={<HomePage />} />
        {/* Route pour la page de connexion. Affiche le composant <LoginPage /> lorsque l'URL est '/login'. */}
        <Route path="/login" element={<LoginPage />} />
        {/* Route pour la page de gestion des tâches. Affiche le composant <TaskListPage /> lorsque l'URL est '/tasks'. */}
        {/* La "protection" de cette route (rediriger vers le login si l'utilisateur n'est pas authentifié) */}
        {/* est gérée À L'INTÉRIEUR de TaskListPage elle-même (en vérifiant le token JWT). */}
        {/* App.jsx se contente ici de définir la route, pas de la sécuriser directement. */}
        <Route path="/tasks" element={<TaskListPage />} />
      </Routes>
    </Router>
  );
}

// j'exporte App comme composant par défaut, pr qu'il puisse être importé par 'main.jsx'.
export default App;
