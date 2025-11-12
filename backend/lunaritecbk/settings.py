
from pathlib import Path

# BASE_DIR : Definit la racine de notre dossier 'backend'
# C'est une référence cruciale pour que Django puisse trouver ses propres fichiers
# (comme la bd ou les fichiers statiques) de manière portable
BASE_DIR = Path(__file__).resolve().parent.parent

             #----------------* Paramètres de Sécurité de Base *--------------#
# SECRET_KEY : Clé unique et secrète utilisée par Django pour la sécurité (signatures, hashs)
# Elle est générée automatiquement et ne doit JAMAIS être partagée ou exposée en production
SECRET_KEY = 'django-insecure-pu8s4suhaa+28k@sx9m!71s*49)ju$*ej!8jl%11_^focr++!z'

# DEBUG : Mode de débogage. Mis à True en développement pour des messages d'erreur détaillés
# DOIT être à False en production pour la sécurité et la performance.
DEBUG = True

# ALLOWED_HOSTS : Liste les noms de domaine autorisés pour héberger l'application.
# En dev, on le laisse vide (on autorise localhost). En production on liste les domaines
ALLOWED_HOSTS = []


# ------------* Définition des Applications du Projet *--------------------#
# INSTALLED_APPS : Cette liste dit à Django quelles "applications" (ses propres modules,
# des librairies tierces, ou nos propres apps) sont actives dans ce projet.
# Chaque app ajoutée apporte des fonctionnalités spécifiques.
INSTALLED_APPS = [
    'django.contrib.admin',       # L'interface d'administration de Django.
    'django.contrib.auth',        # Système d'authentification et de gestion des utilisateurs.
    'django.contrib.contenttypes',
    'django.contrib.sessions',
    'django.contrib.messages',
    'django.contrib.staticfiles',

    # --- Nos Apps Spécifiques et Tierces ---
    'rest_framework',             # Django REST Framework (DRF) : La librairie pour construire notre API RESTful.
    'corsheaders',                # Django CORS Headers : Essentiel pour gérer les requêtes Cross-Origin (CORS)
                                  # et permettre à notre frontend React de communiquer avec ce backend.
    'rest_framework_simplejwt',   # Fournit l'authentification par Tokens JWT (JSON Web Tokens) pour le login sécurisé.
    'tasks',                      # Notre propre application 'tasks', où nous gérons la logique des tâches.
]

# --- Middlewares (Filtres de Requêtes) ---
# MIDDLEWARE : C'est une liste de "couches de traitement" que chaque requête HTTP traverse
# quand elle arrive au serveur et chaque réponse quand elle en repart.
# L'ORDRE des middlewares est TRÈS important.
MIDDLEWARE = [
    # 'corsheaders.middleware.CorsMiddleware' : DOIT être le PREMIER middleware.
    # Il est responsable de l'ajout des en-têtes CORS dans les réponses,
    # autorisant ainsi notre frontend React (qui est sur un port différent) à interagir avec l'API.
    # Sans lui, le navigateur bloquerait nos requêtes pour des raisons de sécurité.
    'corsheaders.middleware.CorsMiddleware',
    'django.middleware.security.SecurityMiddleware',
    'django.contrib.sessions.middleware.SessionMiddleware',
    'django.middleware.common.CommonMiddleware',
    'django.middleware.csrf.CsrfViewMiddleware', # Protège contre les attaques Cross-Site Request Forgery.
    'django.contrib.auth.middleware.AuthenticationMiddleware', # Gère l'authentification des utilisateurs.
    'django.contrib.messages.middleware.MessageMiddleware',
    'django.middleware.clickjacking.XFrameOptionsMiddleware',
]

# CORS_ALLOWED_ORIGINS : C'est la "liste blanche" d'URLs.
# Elle spécifie quelles origines (sites web) sont autorisées à faire des requêtes
# à notre API. C'est la configuration clé pour résoudre les problèmes CORS.
# Ici, nous autorisons les adresses typiques des serveurs de développement React.
CORS_ALLOWED_ORIGINS = [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "http://localhost:5174", # Inclus car c'est le port actuel de notre frontend React.
    "http://127.0.0.1:5174",
]

# ROOT_URLCONF : Indique à Django où trouver le fichier principal de routage des URLs (lunaritecbk/urls.py).
ROOT_URLCONF = 'lunaritecbk.urls'

# TEMPLATES : Configuration pour la gestion des gabarits HTML (non utilisé directement pour notre API, mais requis par Django).
TEMPLATES = [
    {
        'BACKEND': 'django.template.backends.django.DjangoTemplates',
        'DIRS': [],
        'APP_DIRS': True,
        'OPTIONS': {
            'context_processors': [
                'django.template.context_processors.request',
                'django.contrib.auth.context_processors.auth',
                'django.contrib.messages.context_processors.messages',
            ],
        },
    },
]

# WSGI_APPLICATION : Point d'entrée pour les serveurs web compatibles WSGI (pour la production).
WSGI_APPLICATION = 'lunaritecbk.wsgi.application'


# --- Configuration de la Base de Données ---
# DATABASES : Définit quelle base de données Django doit utiliser.
# Ici, nous utilisons SQLite, une base de données légère basée sur un fichier, idéale pour le développement.
DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.sqlite3',
        'NAME': BASE_DIR / 'db.sqlite3', # Le fichier de base de données sera dans le dossier 'backend'.
    }
}


# --- Validation des Mots de Passe ---
# AUTH_PASSWORD_VALIDATORS : Règles de validation pour les mots de passe des utilisateurs.
# Elles renforcent la sécurité des comptes utilisateurs.
AUTH_PASSWORD_VALIDATORS = [
    {
        'NAME': 'django.contrib.auth.password_validation.UserAttributeSimilarityValidator',
    },
    {
        'NAME': 'django.contrib.auth.password_validation.MinimumLengthValidator',
    },
    {
        'NAME': 'django.contrib.auth.password_validation.CommonPasswordValidator',
    },
    {
        'NAME': 'django.contrib.auth.password_validation.NumericPasswordValidator',
    },
]


# --- Internationalisation ---
LANGUAGE_CODE = 'en-us' # Langue par défaut du site.
TIME_ZONE = 'UTC'       # Fuseau horaire.
USE_I18N = True         # Active le support de l'internationalisation.
USE_TZ = True           # Utilise les fuseaux horaires pour les dates et heures.


# --- Fichiers Statiques ---
# STATIC_URL : L'URL à partir de laquelle les fichiers statiques (CSS, JS, images) sont servis.
STATIC_URL = 'static/'


# --- Clé Primaire par Défaut ---
# DEFAULT_AUTO_FIELD : Type de champ par défaut pour les clés primaires automatiques dans les modèles.
DEFAULT_AUTO_FIELD = 'django.db.models.BigAutoField'


# --- Configuration Spécifique à Django REST Framework (DRF) ---
# REST_FRAMEWORK : Configuration GLOBALE pour notre API construite avec DRF.
REST_FRAMEWORK = {
    'DEFAULT_AUTHENTICATION_CLASSES': (
        # Indique à DRF d'utiliser les Tokens JWT (via djangorestframework-simplejwt)
        # pour vérifier l'identité des utilisateurs sur les requêtes API.
        'rest_framework_simplejwt.authentication.JWTAuthentication',
    ),
    'DEFAULT_PERMISSION_CLASSES': (
        # Règle de permission par défaut : toutes nos APIs exigeront qu'un utilisateur soit AUTHENTIFIÉ.
        # C'est une couche de sécurité fondamentale pour nos endpoints.
        'rest_framework.permissions.IsAuthenticated',
    )
}

# --- Notes pour le Carnet (Phrases Clés pour la Présentation Orale) ---
# *   Rôle : Le "centre de contrôle" de tout le projet Django.
# *   INSTALLED_APPS : Liste les modules actifs, y compris DRF, CORS, JWT, et notre app 'tasks'.
# *   MIDDLEWARE : Traitent les requêtes. `CorsMiddleware` est essentiel (et en premier) pour la communication React-Django.
# *   CORS_ALLOWED_ORIGINS : La "liste blanche" d'URLs autorisées (notre frontend React sur localhost:5174).
# *   REST_FRAMEWORK : Configure l'API : utilise l'authentification JWT par défaut et exige un utilisateur connecté.
# *   BASE_DIR : Définit la racine du projet pour la portabilité des chemins.
# *   DEBUG = True : Mode développeur (détails d'erreurs).