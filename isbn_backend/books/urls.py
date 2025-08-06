from django.urls import path
from .views import get_book_info

urlpatterns = [
    path('<str:isbn>/', get_book_info),
]
