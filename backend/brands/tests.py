from decimal import Decimal

from django.contrib.auth import get_user_model
from django.test import TestCase
from rest_framework.test import APIClient

from .models import Brand


def admin_client():
    user = get_user_model().objects.create_superuser("admin", "admin@example.com", "pass12345")
    client = APIClient()
    client.force_authenticate(user)
    return client


class BrandApiTests(TestCase):
    def test_unauthenticated_is_rejected(self):
        self.assertEqual(APIClient().get("/api/v1/brands").status_code, 401)

    def test_non_admin_is_forbidden(self):
        get_user_model().objects.create_user("staff-nope", "x@example.com", "pass12345")
        user = get_user_model().objects.get(username="staff-nope")
        client = APIClient()
        client.force_authenticate(user)
        self.assertEqual(client.get("/api/v1/brands").status_code, 403)

    def test_admin_creates_brand(self):
        client = admin_client()
        resp = client.post("/api/v1/brands", {
            "name": "Sahm", "contact_email": "a@example.com", "commission_rate": "12.50",
        }, format="json")
        self.assertEqual(resp.status_code, 201, resp.content)
        self.assertEqual(Brand.objects.get().commission_rate, Decimal("12.50"))

    def test_commission_rate_cannot_exceed_100(self):
        client = admin_client()
        resp = client.post("/api/v1/brands", {"name": "X", "commission_rate": "101"}, format="json")
        self.assertEqual(resp.status_code, 400)

    def test_name_is_unique(self):
        Brand.objects.create(name="Dup")
        client = admin_client()
        resp = client.post("/api/v1/brands", {"name": "Dup"}, format="json")
        self.assertEqual(resp.status_code, 400)

    def test_status_filter(self):
        Brand.objects.create(name="A", status=Brand.Status.ACTIVE)
        Brand.objects.create(name="B", status=Brand.Status.SUSPENDED)
        client = admin_client()
        resp = client.get("/api/v1/brands?status=suspended")
        self.assertEqual([b["name"] for b in resp.json()["results"]], ["B"])

    def test_update_brand(self):
        brand = Brand.objects.create(name="Old")
        client = admin_client()
        resp = client.patch(f"/api/v1/brands/{brand.pk}", {"status": "suspended"}, format="json")
        self.assertEqual(resp.status_code, 200)
        brand.refresh_from_db()
        self.assertEqual(brand.status, Brand.Status.SUSPENDED)
