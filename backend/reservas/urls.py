from django.urls import include, path
from rest_framework.routers import DefaultRouter

from .views import LaboratorioViewSet, ReservaViewSet

router = DefaultRouter()
router.register("laboratorios", LaboratorioViewSet, basename="laboratorio")
router.register("reservas", ReservaViewSet, basename="reserva")

urlpatterns = [
    path("", include(router.urls)),
]
