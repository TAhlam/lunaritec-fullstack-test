
# --- Imports Essentiels ---
from rest_framework import generics # Importe les "vues génériques" de Django REST Framework (DRF) pour le CRUD.
from .models import Task # Importe notre modèle 'Task' pour interagir avec les données.
from .serializers import TaskSerializer # Importe notre 'TaskSerializer' pour convertir les données.
from rest_framework.permissions import IsAuthenticated # Importe la classe de permission pour protéger l'API.

                         # -------------* Vues d'API pour les Tâches (CRUD) *-------------------

# TaskListCreate : Gère les opérations de liste et de creation de tâches.
# Accessible via l'URL /api/tasks/ (sans ID spécifique).
class TaskListCreate(generics.ListCreateAPIView):
    # queryset : Définit l'ensemble des objets (toutes les tâches) que cette vue doit manipuler.
    queryset = Task.objects.all()
    # serializer_class : Indique à la vue quel serializer utiliser pour convertir les objets Task en JSON et vice-versa.
    serializer_class = TaskSerializer
    # permission_classes : Règle de SÉCURITÉ.
    # [IsAuthenticated] signifie que SEULS les utilisateurs CONNECTÉS peuvent accéder à cette vue.
    permission_classes = [IsAuthenticated]

    # perform_create : Méthode personnalisée exécutée lors de la creation d'une nouvelle tâche
    # Rôle : Associe automatiquement la tâche crée à user qui est actuellement connecté
    #        (l'utilisateur dont le token JWT est valide). Le frontend n'a pas besoin d'envoyer 'owner'.
    def perform_create(self, serializer):
        serializer.save(owner=self.request.user)


# TaskRetrieveUpdateDestroy : Gère les opérations de DÉTAIL, MODIFICATION et SUPPRESSION d'une tâche.
# Accessible via l'URL /api/tasks/<id>/ (avec un ID de tâche spécifique).
class TaskRetrieveUpdateDestroy(generics.RetrieveUpdateDestroyAPIView):
    # queryset : Comme précédemment, définit l'ensemble des tâches.
    queryset = Task.objects.all()
    # serializer_class : Utilise le même serializer pour la tâche unique.
    serializer_class = TaskSerializer
    # permission_classes : Règle de SÉCURITÉ.
    # [IsAuthenticated] signifie que SEULS les utilisateurs CONNECTÉS peuvent accéder à cette vue.
    permission_classes = [IsAuthenticated]


