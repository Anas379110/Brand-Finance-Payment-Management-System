from rest_framework import generics

from .models import CommissionEntry
from .serializers import CommissionEntrySerializer


class CommissionListCreateView(generics.ListCreateAPIView):
    serializer_class = CommissionEntrySerializer

    def get_queryset(self):
        qs = CommissionEntry.objects.select_related("brand")
        brand = self.request.query_params.get("brand")
        if brand:
            qs = qs.filter(brand_id=brand)
        return qs


class CommissionDetailView(generics.RetrieveAPIView):
    queryset = CommissionEntry.objects.select_related("brand")
    serializer_class = CommissionEntrySerializer
