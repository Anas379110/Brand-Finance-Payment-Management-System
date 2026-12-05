from decimal import Decimal

from django.core.validators import MinValueValidator
from django.db import models

from brands.models import Brand
from payments.models import Payment


class CommissionEntry(models.Model):
    """One commission ledger line for a brand order. The rate is a snapshot:
    changing the brand's rate later never rewrites history (Decision 002)."""

    brand = models.ForeignKey(Brand, on_delete=models.CASCADE, related_name="commission_entries")
    order_ref = models.CharField(max_length=64, db_index=True)
    gross = models.DecimalField(max_digits=12, decimal_places=2, validators=[MinValueValidator(0.01)])
    rate = models.DecimalField(max_digits=5, decimal_places=2, validators=[MinValueValidator(0)])
    commission = models.DecimalField(max_digits=12, decimal_places=2, default=0)
    net = models.DecimalField(max_digits=12, decimal_places=2, default=0)
    currency = models.CharField(max_length=3, choices=Payment.Currency.choices, default=Payment.Currency.SYP)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]
        unique_together = ("brand", "order_ref")

    def save(self, *args, **kwargs):
        self.commission = (self.gross * self.rate / Decimal(100)).quantize(Decimal("0.01"))
        self.net = self.gross - self.commission
        super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.brand.name} — {self.order_ref}: {self.commission} {self.currency}"
