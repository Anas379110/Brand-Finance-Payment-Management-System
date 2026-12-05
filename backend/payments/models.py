from django.core.validators import MinValueValidator
from django.db import models

from brands.models import Brand


class Payment(models.Model):
    class Currency(models.TextChoices):
        SYP = "SYP", "Syrian Pound"
        USD = "USD", "US Dollar"

    class Method(models.TextChoices):
        CASH = "cash", "Cash"
        BANK = "bank", "Bank Transfer"
        SHAM_CASH = "sham_cash", "Sham Cash"
        STRIPE = "stripe", "Stripe"

    class Status(models.TextChoices):
        PENDING = "pending", "Pending"
        PAID = "paid", "Paid"
        FAILED = "failed", "Failed"

    brand = models.ForeignKey(Brand, on_delete=models.CASCADE, related_name="payments")
    amount = models.DecimalField(max_digits=12, decimal_places=2, validators=[MinValueValidator(0.01)])
    currency = models.CharField(max_length=3, choices=Currency.choices, default=Currency.SYP)
    period = models.CharField(max_length=7, help_text="Billing month as YYYY-MM.")
    method = models.CharField(max_length=16, choices=Method.choices, default=Method.CASH)
    status = models.CharField(max_length=16, choices=Status.choices, default=Status.PENDING)
    paid_at = models.DateTimeField(null=True, blank=True)
    note = models.CharField(max_length=255, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ["-created_at"]

    def __str__(self):
        return f"{self.brand.name} — {self.amount} {self.currency} ({self.status})"
