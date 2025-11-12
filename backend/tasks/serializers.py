
# --- Imports Essentiels ---
from rest_framework import serializers # Importe la librairie Serializers de Django REST Framework.
from .models import Task # Importe notre modèle 'Task' que nous voulons sérialiser.
# from django.contrib.auth.models import User # Non nécessaire ici car 'owner.username' est déjà dans le modèle Task.

# --------------* Définition du Serializer pour le Modèle 'Task' *-------------------------
class TaskSerializer(serializers.ModelSerializer):
    # 'ModelSerializer' est un outil très pratique de DRF. Il génère automatiquement les champs
    # du serializer à partir d'un modèle Django ('Task').
    # Cela ns fait gagner bcp de temps par rapport à la définition manuelle de chaque champ.

    # owner : Personnalisation de l'affichage du propriétaire de la tâche.
    #   - serializers.ReadOnlyField : Ce champ est en LECTURE SEULE. Le frontend ne peut pas le modifier
    #     ou le spécifier directement lors de la création/modification d'une tâche.
    #   - source='owner.username' : Au lieu d'afficher juste l'ID du propriétaire (ex: owner: 1),
    #     cela affiche directement son NOM D'UTILISATEUR (ex: owner: "admin"), ce qui est plus lisible.
    owner = serializers.ReadOnlyField(source='owner.username')

    class Meta:
        # model = Task : Spécifie que ce serializer est basé sur notre modèle 'Task'.
        model = Task
        # fields = '__all__' : Indique à DRF d'inclure TOUS les champs du modèle 'Task'
        # (id, title, description, completed, owner, created_at, updated_at) dans la sortie JSON de l'API.
        fields = '__all__'

        # Alternative : On pourrait lister les champs explicitement si on voulait exposer seulement certains d'entre eux :
        # fields = ['id', 'owner', 'title', 'description', 'completed', 'created_at', 'updated_at']
