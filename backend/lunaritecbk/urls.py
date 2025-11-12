# backend/lunaritecbk/urls.py

# Rôle : C'est le fichier PRINCIPAL de routage des URLs pour tout notre backend Django.
# Il agit comme un annuaire qui dirige chaque requête web vers le bon traitement.

# --- Imports Essentiels ---
from django.contrib import admin # Nécessaire pour l'interface d'administration.
from django.urls import path, include # 'path' pour définir les routes, 'include' pour organiser les URLs.

# Imports pour l'authentification JWT (JSON Web Token), fournie par djangorestframework-simplejwt.
from rest_framework_simplejwt.views import (
    TokenObtainPairView,   # Vue pour gérer la connexion (login) et fournir les tokens JWT.
    TokenRefreshView,      # Vue pour rafraîchir les tokens d'accès.
)

# --- Définition des Patterns d'URL (urlpatterns) ---
# C'est la liste de toutes les adresses que notre backend reconnaît.
urlpatterns = [
    # 1. URL pour l'Administration Django.
    #    Permet d'accéder à l'interface d'administration pour gérer les données (utilisateurs, tâches).
    path('admin/', admin.site.urls),

    # 2. Point d'entrée de notre API REST pour les Tâches.
    #    Toutes les URLs qui commencent par '/api/' seront gérées par les routes définies
    #    dans le fichier 'urls.py' de notre application 'tasks'.
    #    Ceci organise le code et délègue la responsabilité.
    path('api/', include('tasks.urls')),

    # 3. URLs pour l'Authentification JWT (LOGIN et Rafraîchissement des tokens).
    #    Ces endpoints sont utilisés par le frontend React pour la gestion de la session utilisateur.
    #    '/api/token/' : Endpoint de LOGIN. Le frontend POST username/password ici pour obtenir les JWT.
    path('api/token/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    #    '/api/token/refresh/' : Endpoint pour RAFRAÎCHIR les tokens. Le frontend l'utilise
    #    pour obtenir un nouveau token d'accès sans reconnexion complète (prolonge la session).
    path('api/token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
]

# --- Notes pour le Carnet (Phrases Clés pour la Présentation Orale) ---
# *   Rôle de 'urls.py' : Le "répertoire principal" des URLs du backend.
# *   'admin/' : Accès Admin Django.
# *   'api/' (avec 'include') : C'est notre point d'entrée pour l'API. Délègue le routage des tâches à l'app 'tasks'.
# *   'api/token/' : L'endpoint de LOGIN (POST user/mdp -> tokens JWT). Essentiel pour la connexion.
# *   'api/token/refresh/' : Endpoint pour RAFRAÎCHIR les tokens JWT (maintien de session).