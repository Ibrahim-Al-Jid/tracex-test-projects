from django.urls import path

from dashboard import views

urlpatterns = [
    path("health", views.health),
    path("summary", views.summary),
]
