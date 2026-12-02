
from rest_framework import viewsets
from rest_framework.permissions import IsAuthenticatedOrReadOnly

from .models import Salle, Decouverte, Media, Contribution
from .serializers import (
    SalleSerializer,
    DecouverteSerializer,
    MediaSerializer,
    ContributionSerializer
)


class SalleViewSet(viewsets.ModelViewSet):
    queryset = Salle.objects.all()
    serializer_class = SalleSerializer
    permission_classes = [IsAuthenticatedOrReadOnly]


class DecouverteViewSet(viewsets.ModelViewSet):
    queryset = Decouverte.objects.all()
    serializer_class = DecouverteSerializer
    permission_classes = [IsAuthenticatedOrReadOnly]


class MediaViewSet(viewsets.ModelViewSet):
    queryset = Media.objects.all()
    serializer_class = MediaSerializer
    permission_classes = [IsAuthenticatedOrReadOnly]


class ContributionViewSet(viewsets.ModelViewSet):
    queryset = Contribution.objects.all()
    serializer_class = ContributionSerializer
    permission_classes = [IsAuthenticatedOrReadOnly]
