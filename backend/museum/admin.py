from django.contrib import admin

# Register your models here.

from django.contrib import admin
from .models import Salle, Decouverte, Media, Contribution


class MediaInline(admin.TabularInline):
    model = Media
    extra = 1


class DecouverteInline(admin.TabularInline):
    model = Decouverte
    extra = 1


@admin.register(Salle)
class SalleAdmin(admin.ModelAdmin):
    list_display = ("titre", "numero", "date_creation")
    search_fields = ("titre", "description")
    list_filter = ("date_creation",)
    inlines = [DecouverteInline]


@admin.register(Decouverte)
class DecouverteAdmin(admin.ModelAdmin):
    list_display = ("titre", "salle", "annee", "categorie")
    search_fields = ("titre", "description")
    list_filter = ("salle", "categorie")
    inlines = [MediaInline]


@admin.register(Media)
class MediaAdmin(admin.ModelAdmin):
    list_display = ("decouverte", "type_media", "legende")
    list_filter = ("type_media",)


@admin.register(Contribution)
class ContributionAdmin(admin.ModelAdmin):
    list_display = ("nom_visiteur", "date_creation", "approuvee")
    search_fields = ("nom_visiteur", "message")
    list_filter = ("approuvee", "date_creation")
    list_editable = ("approuvee",)
