from decimal import Decimal

from django.test import TestCase
from django.utils import timezone

from brands.models import Brand
from brands.tests import admin_client
from commissions.models import CommissionEntry
from payments.models import Payment


class DashboardTests(TestCase):
    def setUp(self):
        self.brand = Brand.objects.create(name="Dash", commission_rate=Decimal("10.00"))
        self.client = admin_client()

    def test_totals_are_split_by_currency(self):
        Payment.objects.create(brand=self.brand, amount=Decimal("100"), currency="USD", period="2026-12", status="paid")
        Payment.objects.create(brand=self.brand, amount=Decimal("50"), currency="USD", period="2026-12", status="pending")
        Payment.objects.create(brand=self.brand, amount=Decimal("1000"), currency="SYP", period="2026-12", status="paid")
        resp = self.client.get("/api/v1/dashboard/")
        self.assertEqual(resp.status_code, 200)
        totals = resp.json()["totals"]
        self.assertEqual(totals["collected"]["USD"], "100.00")
        self.assertEqual(totals["collected"]["SYP"], "1000.00")
        self.assertEqual(totals["outstanding"]["USD"], "50.00")

    def test_monthly_series_has_six_buckets(self):
        resp = self.client.get("/api/v1/dashboard/")
        self.assertEqual(len(resp.json()["monthly"]), 6)

    def test_brand_balances_listed(self):
        Payment.objects.create(brand=self.brand, amount=Decimal("7"), currency="USD", period="2026-12", status="paid")
        resp = self.client.get("/api/v1/dashboard/")
        row = resp.json()["brands"][0]
        self.assertEqual(row["name"], "Dash")
        self.assertEqual(row["paid_total"]["USD"], "7.00")

    def test_unauthenticated_is_rejected(self):
        from rest_framework.test import APIClient
        self.assertEqual(APIClient().get("/api/v1/dashboard/").status_code, 401)


class CsvTests(TestCase):
    def setUp(self):
        self.brand = Brand.objects.create(name="CsvBrand", commission_rate=Decimal("10.00"))
        self.client = admin_client()

    def test_payments_csv(self):
        Payment.objects.create(brand=self.brand, amount=Decimal("12.50"), currency="USD", period="2026-12", status="paid")
        resp = self.client.get("/api/v1/reports/payments.csv")
        self.assertEqual(resp.status_code, 200)
        self.assertTrue(resp["Content-Type"].startswith("text/csv"))
        body = resp.content.decode("utf-8-sig")
        self.assertIn("CsvBrand", body)
        self.assertIn("12.50", body)

    def test_commissions_csv(self):
        CommissionEntry.objects.create(brand=self.brand, order_ref="ORD-5", gross=Decimal("10"), rate=10, currency="USD")
        resp = self.client.get("/api/v1/reports/commissions.csv")
        self.assertEqual(resp.status_code, 200)
        body = resp.content.decode("utf-8-sig")
        self.assertIn("ORD-5", body)
        self.assertIn("1.00", body)

    def test_csv_requires_auth(self):
        from rest_framework.test import APIClient
        self.assertEqual(APIClient().get("/api/v1/reports/payments.csv").status_code, 401)
