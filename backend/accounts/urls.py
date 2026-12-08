from django.urls import path
from . import views

urlpatterns = [
    path('signup/', views.signup),
    path('login/', views.login),
    path('visit/', views.visit),
    path('doctors/', views.doctors),
    path('patients/', views.patients),
    path('stats/', views.stats),
]