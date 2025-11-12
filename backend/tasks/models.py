
# --- Imports Essentiels ---
from django.db import models # Librairie de Django pour interagir avec la base de données (modèles, champs).
from django.contrib.auth.models import User # Importe le modèle User de Django, pour lier les tâches aux utilisateurs.

# --- Définition du Modèle 'Task' ---
class Task(models.Model):
    # 'Task' représente la table des tâches ds notre bd.

    # owner : C'est le lien vers l'utilisateur qui a créé ou possède cette tâche.
    #   - models.ForeignKey(User) : Établit une relation "N-1" (plusieurs tâches pour un utilisateur).
    #   - on_delete=models.CASCADE : Si l'utilisateur propriétaire est supprimé, toutes ses tâches le sont aussi (règle d'intégrité).
    owner = models.ForeignKey(User, on_delete=models.CASCADE)

    # title : Le titre de la tâche (String, obligatoire).
    title = models.CharField(max_length=200)

    # description : La description détaillée de la tâche (texte long, optionnel).
    #   - blank=True : Le champ peut être vide dans les formulaires.
    #   - null=True : La colonne peut contenir des valeurs NULL dans la base de données.
    description = models.TextField(blank=True, null=True)

    # completed : Indique si la tâche est terminée (Vrai/Faux, par défaut False).
    #   - default=False : La valeur par défaut pour une nouvelle tâche est "non terminée".
    completed = models.BooleanField(default=False)

    # created_at : Date et heure de création de la tâche (automatique).
    #   - auto_now_add=True : La date est automatiquement définie à la création et n'est plus modifiée.
    created_at = models.DateTimeField(auto_now_add=True)

    # updated_at : Date et heure de la dernière modification de la tâche (automatique).
    #   - auto_now=True : La date est automatiquement mise à jour à chaque sauvegarde du modèle.
    updated_at = models.DateTimeField(auto_now=True)

    # ------------------------ Options du Modèle (Meta Class) ------------------------------
    class Meta:
        # ordering : Définit l'ordre par défaut des tâches lors de leur récupération.
        # '-created_at' signifie du plus récent au plus ancien (ordre décroissant de la date de création).
        ordering = ['-created_at']

    #  Méthode de Représentation (pour l'administration et le débogage)
    def __str__(self):
        # Cette méthode définit comment un objet 'Task' est représenté sous forme de string.
        # C'est utile, par ex, dans l'interface d'administration de Django, pour afficher un titre lisible.
        return self.title