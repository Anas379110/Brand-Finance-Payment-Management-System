import re

from rest_framework import serializers

from .models import Payment


class PaymentSerializer(serializers.ModelSerializer):
    brand_name = serializers.CharField(source="brand.name", read_only=True)

    class Meta:
        model = Payment
        fields = [
            "id", "brand", "brand_name", "amount", "currency", "period",
            "method", "status", "paid_at", "note", "created_at",
        ]
        read_only_fields = ["id", "created_at"]

    def validate_period(self, value):
        if not re.fullmatch(r"\d{4}-(0[1-9]|1[0-2])", value):
            raise serializers.ValidationError("Period must be YYYY-MM.")
        return value
