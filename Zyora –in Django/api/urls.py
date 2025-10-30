from django.urls import path
from .views import ProductList  # Import the view that handles GET requests for products

urlpatterns = [
    path('products/', ProductList.as_view(), name='product-list'),
]
# 