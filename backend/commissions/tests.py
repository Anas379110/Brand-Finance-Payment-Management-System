from decimal import Decimal

from django.test import TestCase
from rest_framework.test import APIClient

from brands.models import Brand
from brands.tests import admin_client
from .models import CommissionEntry


class CommissionMathTests(TestCase):
    def test_save_computes_commission_and_net(self):
        brand = Brand.objects.create(name="A", commission_rate=Decimal("12.50"))
        entry = CommissionEntry.objects.create(
            brand=brand, order_ref="ORD-1", gross=Decimal("200.00"), rate=brand.commission_rate, currency="USD",
        )
        self.assertEqual(entry.commission, Decimal("25.00"))
        self.assertEqual(entry.net, Decimal("175.00"))

    def test_rate_is_a_snapshot(self):
        brand = Brand.objects.create(name="B", commission_rate=Decimal("10.00"))
        entry = CommissionEntry.objects.create(
            brand=brand, order_ref="ORD-2", gross=Decimal("100.00"), rate=brand.commission_rate, currency="USD",
        )
        brand.commission_rate = Decimal("30.00")
        brand.save()
        entry.refresh_from_db()
        self.assertEqual(entry.commission, Decimal("10.00"))

    def test_rounding_half_up_to_cents(self):
        brand = Brand.objects.create(name="C", commission_rate=Decimal("7.50"))
        entry = CommissionEntry.objects.create(
            brand=brand, order_ref="ORD-3", gross=Decimal("33.33"), rate=brand.commission_rate, currency="USD",
        )
        self.assertEqual(entry.commission, Decimal("2.50"))
        self.assertEqual(entry.net, Decimal("30.83"))


class CommissionApiTests(TestCase):
    def test_create_defaults_rate_from_brand(self):
        brand = Brand.objects.create(name="D", commission_rate=Decimal("15.00"))
        client = admin_client()
        resp = client.post("/api/v1/commissions", {
            "brand": brand.id, "order_ref": "ORD-9", "gross": "400.00", "currency": "USD",
        }, format="json")
        self.assertEqual(resp.status_code, 201, resp.content)
        data = resp.json()
        self.assertEqual(data["rate"], "15.00")
        self.assertEqual(data["commission"], "60.00")
        self.assertEqual(data["net"], "340.00")

    def test_duplicate_order_ref_per_brand_rejected(self):
        brand = Brand.objects.create(name="E", commission_rate=Decimal("10.00"))
        CommissionEntry.objects.create(brand=brand, order_ref="ORD-1", gross=1, rate=10, currency="USD")
        client = admin_client()
        resp = client.post("/api/v1/commissions", {
            "brand": brand.id, "order_ref": "ORD-1", "gross": "5.00", "currency": "USD",
        }, format="json")
        self.assertEqual(resp.status_code, 400)

    def test_unauthenticated_is_rejected(self):
        self.assertEqual(APIClient().get("/api/v1/commissions").status_code, 401)
