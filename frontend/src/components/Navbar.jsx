
// --- Imports Essentiels ---
import React from 'react';
// 'Link' : Composant de React Router pr créer des liens de navigation sans recharger la page.
// 'useNavigate' : Hook de React Router pour rediriger l'utilisateur programmatiquement (ex: après déconnexion).
import { Link, useNavigate } from 'react-router-dom';
// 'getAuthToken', 'removeAuthTokens' : Fonctions utilitaires pour interagir avec les tokens JWT stockés.
import { getAuthToken, removeAuthTokens } from '../utils/auth';

// --- Composant Navbar ---
function Navbar() {
  // 1. Initialisation des Hooks
  // 'useNavigate()' : Prépare une fonction pour nous permettre de changer d'URL dans l'application.
  //    C'est utile, par exemple, pour renvoyer l'utilisateur à la page de login après s'être déconnecté.
  const navigate = useNavigate();

  // 2. Vérification de l'état d'authentification de l'utilisateur
  // 'isAuthenticated' : Une variable qui sera 'true' si un token d'accès valide est trouvé dans le localStorage,
  //    et 'false' sinon. Ceci est utilisé pour le rendu conditionnel de la barre de navigation.
  const isAuthenticated = !!getAuthToken(); // Le '!!' convertit le résultat (token ou null) en un booléen.

  // 3. Fonction 'handleLogout' : Gère la déconnexion de l'utilisateur
  const handleLogout = () => {
    // Supprime les tokens (access_token et refresh_token) du localStorage du navigateur.
    removeAuthTokens();
    // Redirige l'utilisateur vers la page de connexion, car il n'est plus authentifié.
    navigate('/login');
  };

  // --- Rendu du Composant ---
  return (
    // La balise <nav> crée la barre de navigation. Les styles en ligne sont pour une présentation simple.
    <nav style={{ padding: '10px', background: '#333', color: '#fff', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <div>
        {/* Lien vers la page d'accueil (toujours visible) */}
        <Link to="/" style={{ color: '#fff', marginRight: '15px' }}>Home</Link>
        {/* Le lien "Tâches" n'est affiché que SI l'utilisateur est connecté ('isAuthenticated' est vrai). */}
        {isAuthenticated && (
          <Link to="/tasks" style={{ color: '#fff', marginRight: '15px' }}>Tâches</Link>
        )}
      </div>
      <div>
        {/* Le lien "Login" n'est affiché que SI l'utilisateur n'est PAS connecté. */}
        {!isAuthenticated && (
          <Link to="/login" style={{ color: '#fff', marginRight: '15px' }}>Login</Link>
        )}
        {/* Le bouton "Déconnexion" n'est affiché que SI l'utilisateur est connecté. */}
        {isAuthenticated && (
          <button onClick={handleLogout} style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer', fontSize: '1em' }}>
            Déconnexion
          </button>
        )}
      </div>
    </nav>
  );
}

// Export du composant pour qu'il puisse être importé et utilisé dans App.jsx.
export default Navbar;
