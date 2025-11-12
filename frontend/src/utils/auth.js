
// --- Clés de Stockage ---
// Ces constantes définissent les noms des clés sous lesquelles nos tokens seront stockés dans localStorage.
// L'utilisation de constantes évite les fautes de frappe et rend le code plus sûr.
const ACCESS_TOKEN_KEY = 'access_token';
const REFRESH_TOKEN_KEY = 'refresh_token';

// --- Fonctions d'Utilitaires ---

/**
 * getAuthToken()
 * Role : Récupère le token d'accès JWT depuis le localStorage.
 * Utilité : Chaque composant qui a besoin de faire une requête authentifiée vers l'API Django
 *          appelle cette fonction pour obtenir le token à inclure dans l'entete 'Authorization'.
 * @returns {string|null} Le token d'accès sous forme de chaîne, ou null s'il n'est pas trouvé.
 */
export const getAuthToken = () => {
  return localStorage.getItem(ACCESS_TOKEN_KEY);
};

/**
 * setAuthTokens(accessToken, refreshToken)
 * Rôle : Stocke les tokens d'accès et de rafraîchissement JWT après une connexion réussie.
 * Utilité : Appelée par la page de connexion (`LoginPage.jsx`) après que l'API Django (`/api/token/`)
 *          ait renvoyé les tokens. Ces tokens sont cruciaux pour les requêtes authentifiées futures.
 * @param {string} accessToken Le token JWT d'accès.
 * @param {string} refreshToken Le token JWT de rafraîchissement.
 */
export const setAuthTokens = (accessToken, refreshToken) => {
  localStorage.setItem(ACCESS_TOKEN_KEY, accessToken);
  localStorage.setItem(REFRESH_TOKEN_KEY, refreshToken);
};

/**
 * removeAuthTokens()
 * Rôle : Supprime tous les tokens d'authentification (access et refresh) du localStorage.
 * Utilité : Appelée lors de la déconnexion de l'utilisateur (via `Navbar.jsx`) ou si un
 *          token devient invalide/expiré, forçant une nouvelle authentification.
 */
export const removeAuthTokens = () => {
  localStorage.removeItem(ACCESS_TOKEN_KEY);
  localStorage.removeItem(REFRESH_TOKEN_KEY);
};

// Il serait judicieux d'ajouter ici une logique pour rafraîchir automatiquement l'access_token
// en utilisant le refresh_token. Cela permettrait à l'utilisateur de rester connecté plus longtemps
// sans avoir à saisir à nouveau ses identifiants
