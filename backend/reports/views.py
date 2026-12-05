import csv
from decimal import Decimal

from django.db.models import Sum
from django.http import HttpResponse
from django.utils import timezone
from rest_framework.permissions import IsAdminUser
from rest_framework.response import Response
from rest_framework.views import APIView

from brands.models import Brand
from commissions.models import CommissionEntry
from payments.models import Payment

CURRENCIES = [choice[0] for choice in Payment.Currency.choices]


def _zero_totals():
    return {c: Decimal("0.00") for c in CURRENCIES}


def _money(qs, field):
    """Sum a money field grouped by currency."""
    totals = _zero_totals()
    for row in qs.values("currency").annotate(total=Sum(field)):
        totals[row["currency"]] = (row["total"] or Decimal("0.00")).quantize(Decimal("0.01"))
    return totals


def _month_key(dt):
    return dt.strftime("%Y-%m")


def _last_n_month_keys(n):
    now = timezone.now()
    keys = []
    y, m = now.year, now.month
    for _ in range(n):
        keys.append(f"{y:04d}-{m:02d}")
        m -= 1
        if m == 0:
            m = 12
            y -= 1
    return list(reversed(keys))


class DashboardView(APIView):
    permission_classes = [IsAdminUser]

    def get(self, request):
        paid = Payment.objects.filter(status=Payment.Status.PAID)
        pending = Payment.objects.filter(status=Payment.Status.PENDING)
        month = timezone.now().strftime("%Y-%m")
        commissions_month = CommissionEntry.objects.filter(created_at__startswith=month)

        brands = []
        for brand in Brand.objects.all():
            b_paid = _money(paid.filter(brand=brand), "amount")
            b_pending = _money(pending.filter(brand=brand), "amount")
            b_comm = _money(brand.commission_entries.all(), "commission")
            brands.append({
                "id": brand.id,
                "name": brand.name,
                "status": brand.status,
                "commission_rate": str(brand.commission_rate),
                "paid_total": {k: str(v) for k, v in b_paid.items()},
                "pending_total": {k: str(v) for k, v in b_pending.items()},
                "commission_total": {k: str(v) for k, v in b_comm.items()},
            })

        keys = _last_n_month_keys(6)
        series = []
        for key in keys:
            collected = _money(paid.filter(created_at__startswith=key), "amount")
            comm = _money(CommissionEntry.objects.filter(created_at__startswith=key), "commission")
            series.append({
                "month": key,
                "collected": {k: str(v) for k, v in collected.items()},
                "commissions": {k: str(v) for k, v in comm.items()},
            })

        return Response({
            "totals": {
                "collected": {k: str(v) for k, v in _money(paid, "amount").items()},
                "outstanding": {k: str(v) for k, v in _money(pending, "amount").items()},
                "commissions_this_month": {k: str(v) for k, v in _money(commissions_month, "commission").items()},
            },
            "brands": brands,
            "monthly": series,
        })


class _CsvView(APIView):
    permission_classes = [IsAdminUser]
    filename = "export.csv"
    header = []

    def rows(self):
        return []

    def get(self, request):
        response = HttpResponse(content_type="text/csv; charset=utf-8-sig")
        response["Content-Disposition"] = f'attachment; filename="{self.filename}"'
        writer = csv.writer(response)
        writer.writerow(self.header)
        for row in self.rows():
            writer.writerow(row)
        return response


class PaymentsCsvView(_CsvView):
    filename = "payments.csv"
    header = ["id", "brand", "amount", "currency", "period", "method", "status", "paid_at", "created_at"]

    def rows(self):
        for p in Payment.objects.select_related("brand").order_by("-created_at"):
            yield [
                p.id, p.brand.name, str(p.amount), p.currency, p.period,
                p.method, p.status,
                p.paid_at.isoformat() if p.paid_at else "",
                p.created_at.isoformat(),
            ]


class CommissionsCsvView(_CsvView):
    filename = "commissions.csv"
    header = ["id", "brand", "order_ref", "gross", "rate", "commission", "net", "currency", "created_at"]

    def rows(self):
        for c in CommissionEntry.objects.select_related("brand").order_by("-created_at"):
            yield [
                c.id, c.brand.name, c.order_ref, str(c.gross), str(c.rate),
                str(c.commission), str(c.net), c.currency, c.created_at.isoformat(),
            ]
