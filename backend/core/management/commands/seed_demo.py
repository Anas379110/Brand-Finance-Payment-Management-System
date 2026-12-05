"""Deterministic demo data: brands, payments and commission entries."""
from datetime import timedelta
from decimal import Decimal

from django.core.management.base import BaseCommand
from django.utils import timezone

from brands.models import Brand
from commissions.models import CommissionEntry
from payments.models import Payment


class Command(BaseCommand):
    help = "Seed deterministic sample brands, payments and commission entries."

    def handle(self, *args, **options):
        if Brand.objects.exists():
            self.stdout.write("Data already seeded; skipping.")
            return

        brands = [
            ("Sahm Textiles", "sahm@example.com", "+963 11 555 0101", Decimal("10.00")),
            ("Damascus Foods", "orders@example.com", "+963 11 555 0102", Decimal("12.50")),
            ("Noura Cosmetics", "hello@example.com", "+963 11 555 0103", Decimal("8.00")),
            ("Atlas Home", "sales@example.com", "+963 11 555 0104", Decimal("15.00")),
            ("Jasmine Books", "info@example.com", "+963 11 555 0105", Decimal("10.00")),
        ]
        objs = {}
        now = timezone.now()
        for name, email, phone, rate in brands:
            objs[name] = Brand.objects.create(
                name=name, contact_email=email, contact_phone=phone,
                commission_rate=rate,
            )

        methods = [Payment.Method.CASH, Payment.Method.BANK, Payment.Method.SHAM_CASH, Payment.Method.STRIPE]
        names = list(objs)
        payments = []
        for i in range(20):
            brand = objs[names[i % len(names)]]
            months_ago = i % 6
            created = now - timedelta(days=30 * months_ago + (i % 9))
            period = created.strftime("%Y-%m")
            status = Payment.Status.PAID if i % 4 != 0 else Payment.Status.PENDING
            if i % 9 == 8:
                status = Payment.Status.FAILED
            currency = Payment.Currency.SYP if i % 3 else Payment.Currency.USD
            amount = Decimal("250000.00") if currency == Payment.Currency.SYP else Decimal("120.00")
            amount += Decimal(i) * (Decimal("5000") if currency == Payment.Currency.SYP else Decimal("3"))
            p = Payment(
                brand=brand, amount=amount, currency=currency, period=period,
                method=methods[i % len(methods)], status=status,
                paid_at=created if status == Payment.Status.PAID else None,
                note=f"Subscription {period}",
            )
            p.created_at = created
            p.save()
            Payment.objects.filter(pk=p.pk).update(created_at=created)
            payments.append(p)

        for i in range(15):
            brand = objs[names[(i * 2) % len(names)]]
            months_ago = (i + 1) % 6
            created = now - timedelta(days=30 * months_ago + (i % 7))
            currency = Payment.Currency.SYP if i % 3 else Payment.Currency.USD
            gross = Decimal("180000.00") if currency == Payment.Currency.SYP else Decimal("95.00")
            gross += Decimal(i) * (Decimal("4000") if currency == Payment.Currency.SYP else Decimal("2"))
            c = CommissionEntry(
                brand=brand, order_ref=f"ORD-{1000 + i}", gross=gross,
                rate=brand.commission_rate, currency=currency,
            )
            c.save()
            CommissionEntry.objects.filter(pk=c.pk).update(created_at=created)

        self.stdout.write(self.style.SUCCESS(
            f"Seeded {Brand.objects.count()} brands, {Payment.objects.count()} payments, "
            f"{CommissionEntry.objects.count()} commission entries."
        ))
