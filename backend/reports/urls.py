from django.urls import path

from .views import CommissionsCsvView, DashboardView, PaymentsCsvView

urlpatterns = [
    path("dashboard/", DashboardView.as_view(), name="dashboard"),
    path("reports/payments.csv", PaymentsCsvView.as_view(), name="payments-csv"),
    path("reports/commissions.csv", CommissionsCsvView.as_view(), name="commissions-csv"),
]
