from django.contrib.auth import get_user_model
from django.test import TestCase
from rest_framework.test import APIClient


class CoreTests(TestCase):
    def test_health_is_public(self):
        resp = APIClient().get("/api/v1/health/")
        self.assertEqual(resp.status_code, 200)
        self.assertEqual(resp.json()["status"], "ok")

    def test_jwt_token_flow(self):
        get_user_model().objects.create_superuser("jwt-admin", "a@example.com", "pass12345")
        client = APIClient()
        resp = client.post("/api/v1/auth/token/", {"username": "jwt-admin", "password": "pass12345"}, format="json")
        self.assertEqual(resp.status_code, 200, resp.content)
        token = resp.json()["access"]
        authed = APIClient()
        authed.credentials(HTTP_AUTHORIZATION=f"Bearer {token}")
        self.assertEqual(authed.get("/api/v1/dashboard/").status_code, 200)

    def test_seed_demo_command(self):
        from django.core.management import call_command
        call_command("seed_demo")
        from brands.models import Brand
        from payments.models import Payment
        from commissions.models import CommissionEntry
        self.assertEqual(Brand.objects.count(), 5)
        self.assertEqual(Payment.objects.count(), 20)
        self.assertEqual(CommissionEntry.objects.count(), 15)
        # idempotent
        call_command("seed_demo")
        self.assertEqual(Brand.objects.count(), 5)
