
// --- Imports Essentiels ---
import React, { useState } from 'react';         // 'useState' : Hook pour gérer l'état local du composant (champs de formulaire, messages d'erreur).
import axios from 'axios';                       // 'axios' : Librairie pour faire des requêtes HTTP (POST) vers notre API Django.
import { useNavigate } from 'react-router-dom';    // 'useNavigate' : Hook de React Router pour rediriger l'utilisateur vers une autre page après login.
import { setAuthTokens } from '../utils/auth'; // Notre fonction utilitaire pour stocker les tokens JWT de manière centralisée.

// --- Composant LoginPage ---
function LoginPage() {
  // 1. Déclaration des États du Composant (Hooks useState)
  // Ces états contrôlent les valeurs des champs du formulaire et l'affichage des messages dynamiques.
  const [username, setUsername] = useState(''); // Contient le texte du champ "Nom d'utilisateur".
  const [password, setPassword] = useState(''); // Contient le texte du champ "Mot de passe".
  const [error, setError] = useState('');       // Contient un message d'erreur si la connexion échoue ou la validation échoue.

  // 2. Initialisation du Hook de navigation
  const navigate = useNavigate(); // Prépare la fonction 'navigate' qui sera utilisée pour la redirection.

  // 3. handleInputChange : Gère les changements dans les champs du formulaire.
  // Cette fonction est appelée à chaque fois que l'utilisateur tape ou modifie un champ.
  // Elle met à jour l'état React correspondant (username ou password), ce qui est la base des "Controlled Components".
  const handleInputChange = (e) => {
    if (e.target.name === 'username') {
      setUsername(e.target.value);
    } else if (e.target.name === 'password') {
      setPassword(e.target.value);
    }
    setError(''); // On efface le message d'erreur dès que l'utilisateur recommence à interagir avec le formulaire.
  };

  // 4. handleSubmit : Gère la soumission du formulaire de connexion.
  // Cette fonction est déclenchée lorsque l'utilisateur clique sur le bouton "Se connecter".
  const handleSubmit = async (e) => {
    e.preventDefault(); // TRÈS IMPORTANT : Empêche le comportement par défaut d'un formulaire HTML (qui rechargerait la page).
    setError('');       // Efface les erreurs précédentes avant une nouvelle tentative de soumission.

    // Validation simple côté client : Vérifie que les champs "Nom d'utilisateur" et "Mot de passe" ne sont pas vides.
    if (!username || !password) {
      setError('Veuillez entrer votre nom d\'utilisateur et votre mot de passe.');
      return; // Si la validation échoue, la fonction s'arrête ici.
    }

    try {
      // 5. Envoi de la requête de connexion (POST) à l'API Django JWT.
      // On utilise 'axios.post' pour envoyer les identifiants à l'endpoint `/api/token/` de notre backend.
      // Le body de la requête contient le 'username' et le 'password'.
      const response = await axios.post('http://localhost:8000/api/token/', {
        username, // Syntaxe raccourcie équivalente à `username: username`
        password, // Syntaxe raccourcie équivalente à `password: password`
      });

      // 6. Gestion du succès de la connexion.
      const { access, refresh } = response.data; // On déstructure la réponse pour extraire les tokens JWT (access_token et refresh_token).

      // On utilise notre fonction utilitaire `setAuthTokens` (de auth.js) pour stocker ces tokens.
      // Cela garde le code propre et centralise la logique de stockage dans `utils/auth.js`.
      setAuthTokens(access, refresh);

      // (Note : Les lignes `localStorage.setItem` que j'avais commentées ici étaient des doublons
      //          de ce que fait `setAuthTokens` et ont été retirées pour la propreté du code.)

      console.log('Login réussi ! Tokens stockés :', access); // Message de confirmation dans la console du navigateur.

      // 7. Redirection après succès.
      // Après une connexion réussie, l'utilisateur est redirigé vers la page des tâches.
      navigate('/tasks');

    } catch (err) {
      // 8. Gestion des erreurs de connexion (tentative échouée).
      // Si l'API Django renvoie une erreur (ex: 400 Bad Request pour identifiants invalides),
      // on l'intercepte ici et affiche un message pertinent à l'utilisateur.
      console.error('Erreur de login :', err.response ? err.response.data : err.message);
      setError(err.response?.data?.detail || 'Erreur de connexion. Vérifiez vos identifiants.');
    }
  };

  // --- Rendu du Composant (l'interface visible de la page de connexion) ---
  return (
    <div style={{ padding: '20px', maxWidth: '400px', margin: 'auto', border: '1px solid #ccc', borderRadius: '8px', marginTop: '50px' }}>
      <h2>Connexion</h2>
      <form onSubmit={handleSubmit}> {/* Le formulaire est lié à notre fonction `handleSubmit`. */}
        {/* Affichage conditionnel d'un message d'erreur si l'état 'error' n'est pas vide. */}
        {error && <p style={{ color: 'red', marginBottom: '10px' }}>{error}</p>}

        {/* Champ de saisie pour le Nom d'utilisateur */}
        <div style={{ marginBottom: '15px' }}>
          <label htmlFor="username" style={{ display: 'block', marginBottom: '5px' }}>Nom d'utilisateur :</label>
          <input
            type="text"
            id="username"
            name="username"
            value={username} // La valeur affichée est contrôlée par l'état 'username'.
            onChange={handleInputChange} // Met à jour l'état 'username' à chaque frappe.
            style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
          />
        </div>

        {/* Champ de saisie pour le Mot de passe */}
        <div style={{ marginBottom: '15px' }}>
          <label htmlFor="password" style={{ display: 'block', marginBottom: '5px' }}>Mot de passe :</label>
          <input
            type="password"
            id="password"
            name="password"
            value={password} // La valeur affichée est contrôlée par l'état 'password'.
            onChange={handleInputChange} // Met à jour l'état 'password' à chaque frappe.
            style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
          />
        </div>

        {/* Bouton de soumission du formulaire */}
        <button type="submit" style={{ width: '100%', padding: '10px', background: '#007bff', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
          Se connecter
        </button>
      </form>
    </div>
  );
}

// Nous exportons LoginPage comme composant par défaut pour qu'il puisse être utilisé par App.jsx (via les routes).
export default LoginPage;
