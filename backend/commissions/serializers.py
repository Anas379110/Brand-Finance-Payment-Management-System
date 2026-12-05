from rest_framework import serializers

from .models import CommissionEntry


class CommissionEntrySerializer(serializers.ModelSerializer):
    brand_name = serializers.CharField(source="brand.name", read_only=True)
    rate = serializers.DecimalField(max_digits=5, decimal_places=2, required=False)

    class Meta:
        model = CommissionEntry
        fields = [
            "id", "brand", "brand_name", "order_ref", "gross", "rate",
            "commission", "net", "currency", "created_at",
        ]
        read_only_fields = ["id", "commission", "net", "created_at"]

    def validate(self, attrs):
        brand = attrs.get("brand") or (self.instance.brand if self.instance else None)
        if "rate" not in attrs and brand is not None:
            attrs["rate"] = brand.commission_rate
        return attrs
