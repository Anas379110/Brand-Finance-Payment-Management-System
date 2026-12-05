from django.contrib import admin

from .models import CommissionEntry


@admin.register(CommissionEntry)
class CommissionEntryAdmin(admin.ModelAdmin):
    list_display = ("brand", "order_ref", "gross", "rate", "commission", "net", "currency", "created_at")
    list_filter = ("currency",)
    search_fields = ("brand__name", "order_ref")
    readonly_fields = ("commission", "net")
