from decimal import Decimal

from django.test import TestCase
from rest_framework.test import APIClient

from brands.models import Brand
from brands.tests import admin_client
from .models import Payment


class PaymentApiTests(TestCase):
    def setUp(self):
        self.brand = Brand.objects.create(name="Acme")
        self.client = admin_client()

    def _post(self, payload):
        base = {"brand": self.brand.id, "amount": "100.00", "currency": "USD", "period": "2026-12"}
        base.update(payload)
        return self.client.post("/api/v1/payments", base, format="json")

    def test_create_payment(self):
        resp = self._post({})
        self.assertEqual(resp.status_code, 201, resp.content)
        self.assertEqual(resp.json()["brand_name"], "Acme")

    def test_amount_must_be_positive(self):
        self.assertEqual(self._post({"amount": "0"}).status_code, 400)
        self.assertEqual(self._post({"amount": "-5"}).status_code, 400)

    def test_period_format_is_validated(self):
        self.assertEqual(self._post({"period": "Dec 2026"}).status_code, 400)
        self.assertEqual(self._post({"period": "2026-13"}).status_code, 400)
        self.assertEqual(self._post({"period": "2026-1"}).status_code, 400)

    def test_filter_by_brand_and_status(self):
        other = Brand.objects.create(name="Other")
        Payment.objects.create(brand=self.brand, amount=1, currency="USD", period="2026-12", status="paid")
        Payment.objects.create(brand=other, amount=2, currency="USD", period="2026-12", status="pending")
        resp = self.client.get(f"/api/v1/payments?brand={other.id}")
        self.assertEqual(len(resp.json()["results"]), 1)
        resp = self.client.get("/api/v1/payments?status=paid")
        self.assertEqual(len(resp.json()["results"]), 1)

    def test_unauthenticated_is_rejected(self):
        self.assertEqual(APIClient().get("/api/v1/payments").status_code, 401)
