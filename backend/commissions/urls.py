from django.urls import path

from .views import CommissionDetailView, CommissionListCreateView

urlpatterns = [
    path("commissions", CommissionListCreateView.as_view(), name="commission-list"),
    path("commissions/<int:pk>", CommissionDetailView.as_view(), name="commission-detail"),
]
