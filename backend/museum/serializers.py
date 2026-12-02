
from rest_framework import serializers
from .models import Salle, Decouverte, Media, Contribution


class MediaSerializer(serializers.ModelSerializer):
    class Meta:
        model = Media
        fields = "__all__"


class DecouverteSerializer(serializers.ModelSerializer):
    medias = MediaSerializer(many=True, read_only=True)

    class Meta:
        model = Decouverte
        fields = "__all__"


class SalleSerializer(serializers.ModelSerializer):
    decouvertes = DecouverteSerializer(many=True, read_only=True)

    class Meta:
        model = Salle
        fields = "__all__"


class ContributionSerializer(serializers.ModelSerializer):
    class Meta:
        model = Contribution
        fields = "__all__"
        read_only_fields = ("date_creation",)
