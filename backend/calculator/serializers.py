from rest_framework import serializers
from decimal import Decimal


class EMICalculatorSerializer(serializers.Serializer):
    principal = serializers.DecimalField(
        max_digits=15,
        decimal_places=2,
        min_value=Decimal("0.01")
    )

    annual_interest_rate = serializers.DecimalField(
        max_digits=5,
        decimal_places=2,
        min_value=0,
        max_value=100
    )

    tenure_months = serializers.IntegerField(
        min_value=1,
        max_value=360
    )

class EMIRecordSerializer(serializers.ModelSerializer):

    class Meta:
        from .models import EMIRecord

        model = EMIRecord
        fields = [
            "id",
            "principal",
            "annual_interest_rate",
            "tenure_months",
            "monthly_emi",
            "total_interest",
            "total_payment",
            "created_at",
        ]
