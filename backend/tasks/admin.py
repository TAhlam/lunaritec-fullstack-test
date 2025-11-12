# backend/tasks/admin.py
from django.contrib import admin
from .models import Task # Importe ton modèle Task

# Enregistre le modèle Task dans l'interface d'administration de Django.
# Cela te permettra de voir, ajouter, modifier, et supprimer les tâches
# directement depuis http://localhost:8000/admin/
admin.site.register(Task)

# Enregistrer des modèles Django dans l'interface d'administration.
# admin.site.register(Task) : Permet de gérer les tâches via /admin/.