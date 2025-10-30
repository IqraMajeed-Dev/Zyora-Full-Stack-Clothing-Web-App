
from rest_framework import serializers
from .models import Product

class ProductSerializer(serializers.ModelSerializer):
    image = serializers.ImageField(required=False)  # Add ImageField to handle image uploads

    class Meta:
        model = Product
        fields = ['id', 'name', 'price', 'image']
# 