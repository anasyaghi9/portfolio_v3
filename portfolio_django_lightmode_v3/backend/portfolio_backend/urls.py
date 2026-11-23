from django.conf import settings
from django.conf.urls.static import static
from django.contrib import admin
from django.urls import path
from content.views import ContentView, ContactView, HealthView

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/v1/content/', ContentView.as_view(), name='portfolio-content'),
    path('api/v1/contact/', ContactView.as_view(), name='portfolio-contact'),
    path('api/v1/health/', HealthView.as_view(), name='portfolio-health'),
]
if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
