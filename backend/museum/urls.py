
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    SalleViewSet,
    DecouverteViewSet,
    MediaViewSet,
    ContributionViewSet
)

router = DefaultRouter()

router.register("salles", SalleViewSet)
router.register("decouvertes", DecouverteViewSet)
router.register("medias", MediaViewSet)
router.register("contributions", ContributionViewSet)

urlpatterns = [
    path("", include(router.urls)),
]
