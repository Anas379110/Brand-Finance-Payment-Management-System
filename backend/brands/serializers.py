from rest_framework import serializers

from .models import Brand


class BrandSerializer(serializers.ModelSerializer):
    class Meta:
        model = Brand
        fields = ["id", "name", "contact_email", "contact_phone", "status", "commission_rate", "created_at"]
        read_only_fields = ["id", "created_at"]
