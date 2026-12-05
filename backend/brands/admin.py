from django.contrib import admin

from .models import Brand


@admin.register(Brand)
class BrandAdmin(admin.ModelAdmin):
    list_display = ("name", "status", "commission_rate", "contact_email", "created_at")
    list_filter = ("status",)
    search_fields = ("name", "contact_email")
