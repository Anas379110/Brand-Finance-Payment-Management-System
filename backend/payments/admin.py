from django.contrib import admin

from .models import Payment


@admin.register(Payment)
class PaymentAdmin(admin.ModelAdmin):
    list_display = ("brand", "amount", "currency", "period", "method", "status", "created_at")
    list_filter = ("status", "currency", "method")
    search_fields = ("brand__name",)
