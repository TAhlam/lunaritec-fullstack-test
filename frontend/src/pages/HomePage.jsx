
// --- Imports Essentiels ---
import React from 'react'; // Importer la librairie React pour créer le composant.

// --- Composant HomePage ---
function HomePage() {
  // --- Rendu du Composant ---
  return (
    <div style={{ padding: '20px', textAlign: 'center', marginTop: '50px' }}>
      {/* Titre accueillant pour l'application */}
      <h2>Bienvenue sur l'Application de Gestion des Tâches !</h2>
      {/* Message invitant l'utilisateur à se connecter */}
      <p>Veuillez vous connecter pour gérer vos tâches.</p>
    </div>
  );
}

// Nous exportons HomePage pour qu'il puisse être importé et utilisé dans App.jsx (via les routes).
export default HomePage;

