from django.contrib import admin

from .models import Laboratorio, Reserva


@admin.register(Laboratorio)
class LaboratorioAdmin(admin.ModelAdmin):
    list_display = ("nome", "bloco", "capacidade")


@admin.register(Reserva)
class ReservaAdmin(admin.ModelAdmin):
    list_display = ("laboratorio", "responsavel", "data", "hora_inicio", "hora_fim")
    list_filter = ("laboratorio", "data")

# Register your models here.
