from django.contrib import admin  # Add this import to solve the admin site error
from django.conf import settings
from django.conf.urls.static import static
from django.urls import path, include
from rest_framework_simplejwt.views import TokenObtainPairView

urlpatterns = [
    path('admin/', admin.site.urls),  # Admin panel URL
    path('api/', include('api.urls')),  # Your API URLs
    path('api/token/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
]

# 