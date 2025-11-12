
# --- Imports Essentiels ---
from django.urls import path # Pour définir des chemins d'URL.
from .views import TaskListCreate, TaskRetrieveUpdateDestroy # Importe nos vues d'API pour les tâches.

# --- Définition des Patterns d'URL pour l'Application 'tasks' ---
# 'urlpatterns' est la liste des adrs que l'app 'tasks' gère.
urlpatterns = [
    # 1. '/tasks/' : Gère la liste de toutes les tâches et la crétion d'une nouvelle tâche.
    #    - Accessible par les méthodes HTTP GET et POST.
    #    - Appelle notre vue TaskListCreate pour la logique.
    path('tasks/', TaskListCreate.as_view(), name='task-list-create'),

    # 2. '/tasks/<int:pk>/' : Gère le DÉTAIL, la MODIFICATION et la SUPPRESSION d'une tâche spécifique.
    #    - '<int:pk>' est un "paramètre d'URL" : il capture l'ID numérique (primary key) de la tâche.
    #    - Accessible par les méthodes HTTP GET, PUT/PATCH, DELETE.
    #    - Appelle notre vue TaskRetrieveUpdateDestroy pour la logique.
    path('tasks/<int:pk>/', TaskRetrieveUpdateDestroy.as_view(), name='task-detail'),
]
