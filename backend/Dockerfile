# ---  1 : Base de l'Image ---
# on utilise une image python officielle et légère (basée sur Debian "buster") comme point de départ
# c'est la version de Python qui sera dans notre conteneur.
FROM python:3.10-slim-bookworm

# --- 2 : Configuration de l'env dans le Conteneur ---
# definit le répertoire de travail par défaut à l'intérieur du conteneur
# Toutes les commandes suivantes seront exécutées depuis ce dossier app
WORKDIR /app

# --- 3 : Installation des Dépendances py---
# Copie le fichier requirements.txt
COPY requirements.txt /app/

# installe toutes les librairies py listées dans requirements.txt
# '--no-cache-dir' réduit la taille de l'image Docker finale en ne conservant pas le cache d'installation
RUN pip install --no-cache-dir -r requirements.txt

# ---  4 : Copie du Code de l'app---
# Copie tout le reste du code de notre dossier 'backend' (y compris lunaritecbk/, tasks/, manage.py) vers app
COPY . /app/

# ---5 : configuration du reseau et de la commande de lancement ---
# informe docker que le conteneur va écouter sur le port 8000
# c'est une documentation et aide docker Compose
EXPOSE 8000

# definit la commande par defaut a executer qd le conteneur demarre
# cela lance le serveur Django et '0.0.0.0:8000' lui dit d'écouter sur toutes les interfaces
# réseau disponibles ds le conteneur ce qui est nec pr l'accès externe
CMD ["python", "manage.py", "runserver", "0.0.0.0:8000"]

