from rest_framework import generics

from .models import Payment
from .serializers import PaymentSerializer


class PaymentListCreateView(generics.ListCreateAPIView):
    serializer_class = PaymentSerializer

    def get_queryset(self):
        qs = Payment.objects.select_related("brand")
        brand = self.request.query_params.get("brand")
        status = self.request.query_params.get("status")
        period = self.request.query_params.get("period")
        if brand:
            qs = qs.filter(brand_id=brand)
        if status:
            qs = qs.filter(status=status)
        if period:
            qs = qs.filter(period=period)
        return qs


class PaymentDetailView(generics.RetrieveUpdateAPIView):
    queryset = Payment.objects.select_related("brand")
    serializer_class = PaymentSerializer
