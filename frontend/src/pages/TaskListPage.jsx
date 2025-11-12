// frontend/src/pages/TaskListPage.jsx

// Rôle : C'est la page PRINCIPALE de notre application une fois l'utilisateur connecté.
// Elle fournit l'interface complète pour gérer les tâches de l'utilisateur :
// - Visualiser toutes les tâches (Read).
// - Ajouter de nouvelles tâches (Create).
// - Modifier les tâches existantes (Update).
// - Supprimer les tâches (Delete).
// C'est le cœur de notre fonctionnalité CRUD (Create, Read, Update, Delete) côté frontend,
// en interagissant avec l'API REST de notre backend Django.

// --- Imports Essentiels ---
import React, { useState, useEffect } from 'react'; // 'useState' pour la gestion de l'état local, 'useEffect' pour les effets de bord (ex: chargement initial).
import axios from 'axios';               // 'axios' : La librairie pour faire des requêtes HTTP (GET, POST, PATCH, DELETE) vers notre API.
import { useNavigate } from 'react-router-dom'; // 'useNavigate' : Hook de React Router pour rediriger l'utilisateur (par ex. si son token expire).
import { getAuthToken, removeAuthTokens } from '../utils/auth'; // Nos fonctions utilitaires pour gérer les tokens JWT (récupérer, supprimer).

// --- Composant TaskListPage ---
function TaskListPage() {
  // 1. Déclaration des États du Composant (Hooks useState)
  // Ces états contrôlent l'affichage et le comportement dynamique de la page.

  // États pour la liste générale des tâches et les messages d'état de l'UI.
  const [tasks, setTasks] = useState([]);                  // Contient le tableau de toutes les tâches à afficher.
  const [loading, setLoading] = useState(true);            // 'true' pendant le chargement des tâches, 'false' après.
  const [error, setError] = useState('');                  // Contient un message d'erreur à afficher à l'utilisateur si quelque chose ne va pas.

  // États spécifiques au formulaire de CRÉATION d'une nouvelle tâche.
  const [newTaskTitle, setNewTaskTitle] = useState('');    // La valeur du champ de saisie pour le titre de la nouvelle tâche.
  const [newTaskDescription, setNewTaskDescription] = useState(''); // La valeur du champ de saisie pour la description de la nouvelle tâche.

  // États spécifiques au mode MODIFICATION d'une tâche existante.
  const [editingTaskId, setEditingTaskId] = useState(null); // Contient l'ID de la tâche en cours d'édition, ou 'null' si aucune tâche n'est éditée.
  const [editTitle, setEditTitle] = useState('');          // La valeur du titre pendant l'édition.
  const [editDescription, setEditDescription] = useState(''); // La valeur de la description pendant l'édition.
  const [editCompleted, setEditCompleted] = useState(false); // Le statut 'terminée' pendant l'édition.

  // 2. Initialisation du Hook de navigation
  const navigate = useNavigate(); // Prépare une fonction pour nous permettre de changer d'URL dans l'application.

  // --- Fonctions d'Interaction avec l'API Django (CRUD) ---

  /**
   * fetchTasks() : Gère la récupération de la liste des tâches depuis le backend. (Opération READ)
   * Cette fonction est essentielle pour charger les tâches au démarrage de la page et pour rafraîchir la liste.
   */
  const fetchTasks = async () => {
    // 1. Protection côté client : Vérification du token d'authentification.
    // Chaque requête à une API protégée doit inclure un token JWT valide.
    // Si aucun token n'est trouvé, ou s'il est invalide, nous redirigeons l'utilisateur
    // vers la page de login pour qu'il se reconnecte. C'est une première couche de sécurité frontend.
    const token = getAuthToken();
    if (!token) {
      removeAuthTokens(); // Nettoie tout token potentiellement corrompu ou résiduel.
      navigate('/login'); // Redirige l'utilisateur.
      return;
    }

    try {
      // 2. Requête GET authentifiée vers l'API Django.
      // On utilise axios.get et on inclut notre token JWT dans l'en-tête 'Authorization'.
      // L'API Django utilise ce token pour vérifier notre identité et nos permissions.
      const response = await axios.get('http://localhost:8000/api/tasks/', {
        headers: {
          Authorization: `Bearer ${token}`, // Format standard pour envoyer les tokens JWT.
        },
      });
      setTasks(response.data); // Met à jour l'état 'tasks' avec la liste des tâches reçues.
      setLoading(false);      // Indique que le chargement est terminé.
    } catch (err) {
      console.error("Erreur lors de la récupération des tâches :", err);
      setError('Impossible de charger les tâches. Veuillez réessayer.');
      setLoading(false);
      // 3. Gestion des erreurs d'authentification de l'API (401 Unauthorized / 403 Forbidden).
      // Si le backend rejette notre token (expiré, invalide), nous déconnectons l'utilisateur
      // et le renvoyons au login pour qu'il obtienne un nouveau token.
      if (err.response && (err.response.status === 401 || err.response.status === 403)) {
        removeAuthTokens();
        navigate('/login');
      }
    }
  };

  /**
   * useEffect : Hook de cycle de vie.
   * Il est exécuté une fois au premier rendu du composant pour charger initialement les tâches.
   * Il se re-déclenchera si 'navigate' change (ce qui est rare ici).
   */
  useEffect(() => {
    fetchTasks();
  }, [navigate]);

  /**
   * handleCreateTask() : Gère l'ajout d'une nouvelle tâche via le formulaire. (Opération CREATE)
   */
  const handleCreateTask = async (e) => {
    e.preventDefault(); // Empêche le navigateur de recharger la page après la soumission du formulaire.
    setError('');       // Efface les messages d'erreur précédents.

    // Validation côté client : Assure que le champ "Titre" n'est pas vide.
    if (!newTaskTitle.trim()) {
      setError('Le titre de la tâche ne peut pas être vide.');
      return;
    }

    // Protection côté client : Vérification du token avant d'envoyer la requête de création.
    const token = getAuthToken();
    if (!token) {
      removeAuthTokens();
      navigate('/login');
      return;
    }

    try {
      // Requête POST authentifiée vers l'API Django pour créer une tâche.
      // Le body de la requête contient le titre, la description et le statut par défaut.
      const response = await axios.post('http://localhost:8000/api/tasks/', {
        title: newTaskTitle,
        description: newTaskDescription,
        completed: false, // Les nouvelles tâches sont par défaut non complétées.
      }, {
        headers: {
          Authorization: `Bearer ${token}`, // Envoie le token JWT pour authentification.
        },
      });
      // Mise à jour OPTIMISTE de l'UI : Ajoute immédiatement la nouvelle tâche à notre liste locale.
      // Cela évite d'avoir à refaire un fetch complet et rend l'application plus réactive.
      setTasks([...tasks, response.data]);
      // Réinitialise les champs du formulaire d'ajout après la création réussie.
      setNewTaskTitle('');
      setNewTaskDescription('');
    } catch (err) {
      console.error("Erreur lors de la création de la tâche :", err);
      setError(err.response?.data?.detail || 'Erreur lors de la création de la tâche.');
      if (err.response && (err.response.status === 401 || err.response.status === 403)) {
        removeAuthTokens();
        navigate('/login');
      }
    }
  };

  /**
   * handleDeleteTask(taskId) : Gère la suppression d'une tâche spécifique. (Opération DELETE)
   */
  const handleDeleteTask = async (taskId) => {
    // Vérification du token avant la suppression.
    const token = getAuthToken();
    if (!token) {
      removeAuthTokens();
      navigate('/login');
      return;
    }

    // Demande de confirmation à l'utilisateur pour éviter les suppressions accidentelles.
    if (!window.confirm("Êtes-vous sûr de vouloir supprimer cette tâche ?")) {
      return; // Annule l'opération si l'utilisateur ne confirme pas.
    }

    try {
      // Requête DELETE authentifiée vers l'API Django pour supprimer la tâche.
      await axios.delete(`http://localhost:8000/api/tasks/${taskId}/`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      // Met à jour la liste des tâches affichée localement :
      // On filtre le tableau 'tasks' pour retirer la tâche qui vient d'être supprimée.
      setTasks(tasks.filter((task) => task.id !== taskId));
    } catch (err) {
      console.error("Erreur lors de la suppression de la tâche :", err);
      setError(err.response?.data?.detail || 'Erreur lors de la suppression de la tâche.');
      if (err.response && (err.response.status === 401 || err.response.status === 403)) {
        removeAuthTokens();
        navigate('/login');
      }
    }
  };

  /**
   * handleEditClick(task) : Prépare l'interface pour l'édition d'une tâche.
   * Passe le composant en "mode édition" pour la tâche sélectionnée.
   */
  const handleEditClick = (task) => {
    setEditingTaskId(task.id);           // Mémorise l'ID de la tâche en cours d'édition.
    setEditTitle(task.title);             // Prépare le champ de modification du titre avec la valeur actuelle.
    setEditDescription(task.description); // Prépare le champ de modification de la description.
    setEditCompleted(task.completed);     // Prépare le champ du statut complété.
  };

  /**
   * handleSaveEdit(e, taskId) : Gère la soumission du formulaire de modification. (Opération UPDATE)
   */
  const handleSaveEdit = async (e, taskId) => {
    e.preventDefault(); // Empêche le rechargement de la page.
    setError('');       // Efface les messages d'erreur.

    // Validation côté client pour le titre.
    if (!editTitle.trim()) {
      setError('Le titre de la tâche ne peut pas être vide.');
      return;
    }

    // Vérification du token avant d'envoyer les modifications.
    const token = getAuthToken();
    if (!token) {
      removeAuthTokens();
      navigate('/login');
      return;
    }

    try {
      // Requête PATCH authentifiée pour modifier partiellement une tâche spécifique.
      // Le body contient les champs que nous voulons modifier.
      const response = await axios.patch(`http://localhost:8000/api/tasks/${taskId}/`, {
        title: editTitle,
        description: editDescription,
        completed: editCompleted,
      }, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      // Met à jour la tâche dans la liste locale :
      // On parcourt la liste des tâches. Quand on trouve la tâche modifiée (par son ID),
      // on la remplace par la nouvelle version reçue de l'API. Les autres tâches restent inchangées.
      setTasks(tasks.map((task) =>
        task.id === taskId ? response.data : task
      ));
      setEditingTaskId(null); // Quitte le mode édition après la sauvegarde réussie.
    } catch (err) {
      console.error("Erreur lors de la modification de la tâche :", err);
      setError(err.response?.data?.detail || 'Erreur lors de la modification de la tâche.');
      if (err.response && (err.response.status === 401 || err.response.status === 403)) {
        removeAuthTokens();
        navigate('/login');
      }
    }
  };

  /**
   * handleCancelEdit() : Annule le mode édition sans sauvegarder les changements.
   */
  const handleCancelEdit = () => {
    setEditingTaskId(null); // Quitte le mode édition.
  };

  // --- Rendu Conditionnel pour l'Interface Utilisateur ---

  // Affiche un message de chargement tant que les tâches ne sont pas encore récupérées.
  if (loading) {
    return <div style={{ padding: '20px', textAlign: 'center' }}>Chargement des tâches...</div>;
  }

  // Affiche un message d'erreur si une erreur critique s'est produite lors du chargement ou d'une opération.
  if (error) {
    return <div style={{ padding: '20px', color: 'red', textAlign: 'center' }}>Erreur : {error}</div>;
  }

  // --- Rendu du Composant (l'interface CRUD complète) ---
  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: 'auto' }}>
      <h2>Mes Tâches</h2>

      {/* Section : Formulaire pour CRÉER une nouvelle tâche */}
      {/* Ce formulaire permet à l'utilisateur d'ajouter de nouvelles tâches à sa liste. */}
      <div style={{ marginBottom: '30px', border: '1px solid #eee', padding: '15px', borderRadius: '8px', background: '#f9f9f9' }}>
        <h3>Ajouter une nouvelle tâche</h3>
        <form onSubmit={handleCreateTask}> {/* Le formulaire appellera 'handleCreateTask' lors de la soumission. */}
          <div style={{ marginBottom: '10px' }}>
            <input
              type="text"
              placeholder="Titre de la tâche"
              value={newTaskTitle}
              onChange={(e) => setNewTaskTitle(e.target.value)}
              style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
            />
          </div>
          <div style={{ marginBottom: '10px' }}>
            <textarea
              placeholder="Description de la tâche (optionnel)"
              value={newTaskDescription}
              onChange={(e) => setNewTaskDescription(e.target.value)}
              rows="3"
              style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
            ></textarea>
          </div>
          <button type="submit" style={{ padding: '8px 15px', background: '#28a745', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
            Ajouter Tâche
          </button>
        </form>
      </div>

      {/* Section : LISTE des tâches existantes */}
      {/* Affichage conditionnel : Si le tableau 'tasks' est vide, on affiche un message. */}
      {/* Sinon, on affiche la liste de toutes les tâches. */}
      {tasks.length === 0 ? (
        <p style={{ textAlign: 'center', color: '#555' }}>Aucune tâche pour le moment. Créez-en une !</p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {/* On parcourt chaque tâche dans le tableau 'tasks' pour l'afficher. */}
          {/* 'key={task.id}' est crucial pour la performance de React dans les listes. */}
          {tasks.map((task) => (
            <li key={task.id} style={{ border: '1px solid #ddd', padding: '10px', marginBottom: '10px', borderRadius: '4px', display: 'flex', flexDirection: 'column', gap: '10px', background: '#fff' }}>
              {/* Rendu conditionnel : Si cette tâche est en "mode édition"... */}
              {editingTaskId === task.id ? (
                // ...on affiche le formulaire de MODIFICATION pré-rempli.
                <form onSubmit={(e) => handleSaveEdit(e, task.id)} style={{ width: '100%' }}>
                  <div style={{ marginBottom: '10px' }}>
                    <input
                      type="text"
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                      style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
                    />
                  </div>
                  <div style={{ marginBottom: '10px' }}>
                    <textarea
                      value={editDescription}
                      onChange={(e) => setEditDescription(e.target.value)}
                      rows="3"
                      style={{ width: '100%', padding: '8px', border: '1px solid #ddd', borderRadius: '4px' }}
                    ></textarea>
                  </div>
                  <div style={{ marginBottom: '10px' }}>
                    <input
                      type="checkbox"
                      id={`completed-${task.id}`}
                      checked={editCompleted}
                      onChange={(e) => setEditCompleted(e.target.checked)}
                      style={{ marginRight: '5px' }}
                    />
                    <label htmlFor={`completed-${task.id}`}>Terminée</label>
                  </div>
                  {/* Boutons de sauvegarde et d'annulation de l'édition. */}
                  <button type="submit" style={{ padding: '5px 10px', background: '#007bff', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer', marginRight: '10px' }}>
                    Sauvegarder
                  </button>
                  <button type="button" onClick={handleCancelEdit} style={{ padding: '5px 10px', background: '#6c757d', color: '#fff', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                    Annuler
                  </button>
                </form>
              ) : ( // ...sinon, on affiche les détails de la tâche normalement (mode lecture).
                <div style={{ width: '100%' }}>
                  <h3 style={{ margin: '0 0 5px 0' }}>{task.title}</h3>
                  <p style={{ margin: '0', color: '#666' }}>{task.description}</p>
                  <p style={{ margin: '0', fontSize: '0.8em', color: '#999' }}>Status: {task.completed ? 'Terminée' : 'En cours'}</p>
                  <p style={{ margin: '0', fontSize: '0.8em', color: '#999' }}>Propriétaire: {task.owner}</p>
                </div>
              )}

              {/* Boutons d'action (Modifier/Supprimer) : Affichés uniquement si la tâche N'EST PAS en mode édition. */}
              <div style={{ alignSelf: 'flex-end', display: 'flex', gap: '10px' }}>
                {editingTaskId !== task.id && (
                  <> {/* Fragment React : groupe les boutons sans ajouter un div inutile au DOM. */}
                    <button onClick={() => handleEditClick(task)} style={{ padding: '5px 10px', cursor: 'pointer', background: '#ffc107', border: 'none', borderRadius: '4px', color: '#333' }}>
                      Modifier
                    </button>
                    <button onClick={() => handleDeleteTask(task.id)} style={{ padding: '5px 10px', cursor: 'pointer', background: '#dc3545', color: '#fff', border: 'none', borderRadius: '4px' }}>
                      Supprimer
                    </button>
                  </>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

// Nous exportons TaskListPage pour qu'il puisse être importé et utilisé dans App.jsx (via les routes).
export default TaskListPage;

