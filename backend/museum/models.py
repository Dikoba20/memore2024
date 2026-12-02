
from django.db import models


class Salle(models.Model):
    titre = models.CharField(max_length=200)
    description = models.TextField()
    numero = models.PositiveIntegerField(unique=True)
    image = models.ImageField(
        upload_to="salles/",
        blank=True,
        null=True
    )
    date_creation = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["numero"]
        verbose_name = "Salle"
        verbose_name_plural = "Salles"

    def __str__(self):
        return self.titre


class Decouverte(models.Model):
    salle = models.ForeignKey(
        Salle,
        on_delete=models.CASCADE,
        related_name="decouvertes"
    )
    titre = models.CharField(max_length=200)
    description = models.TextField()
    contenu_detaille = models.TextField()
    annee = models.CharField(max_length=20, blank=True)
    categorie = models.CharField(max_length=100, blank=True)
    date_creation = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["titre"]
        verbose_name = "Découverte"
        verbose_name_plural = "Découvertes"

    def __str__(self):
        return self.titre


class Media(models.Model):
    TYPES = [
        ("image", "Image"),
        ("video", "Vidéo"),
    ]

    decouverte = models.ForeignKey(
        Decouverte,
        on_delete=models.CASCADE,
        related_name="medias"
    )
    type_media = models.CharField(
        max_length=10,
        choices=TYPES
    )
    fichier = models.FileField(upload_to="medias/")
    legende = models.CharField(max_length=255, blank=True)

    def __str__(self):
        return f"{self.type_media} - {self.decouverte.titre}"


class Contribution(models.Model):
    nom_visiteur = models.CharField(max_length=100, blank=True)
    message = models.TextField()
    date_creation = models.DateTimeField(auto_now_add=True)
    approuvee = models.BooleanField(default=False)

    class Meta:
        ordering = ["-date_creation"]
        verbose_name = "Contribution"
        verbose_name_plural = "Contributions"

    def __str__(self):
        return f"Contribution de {self.nom_visiteur or 'Visiteur'}"
