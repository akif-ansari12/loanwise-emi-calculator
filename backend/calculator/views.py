
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from .serializers import EMIRecordSerializer

from .serializers import EMICalculatorSerializer
from .services import calculate_emi
from .models import EMIRecord


class EMICalculatorView(APIView):

    def post(self, request):
        serializer = EMICalculatorSerializer(data=request.data)

        if serializer.is_valid():
            data = serializer.validated_data

            result = calculate_emi(
                float(data["principal"]),
                float(data["annual_interest_rate"]),
                data["tenure_months"]
            )

            EMIRecord.objects.create(
                principal=data["principal"],
                annual_interest_rate=data["annual_interest_rate"],
                tenure_months=data["tenure_months"],
                monthly_emi=result["monthly_emi"],
                total_interest=result["total_interest"],
                total_payment=result["total_payment"]
            )

            return Response(result, status=status.HTTP_200_OK)

        return Response(
            serializer.errors,
            status=status.HTTP_400_BAD_REQUEST
        )

class EMIHistoryView(APIView):

    def get(self, request):
        records = EMIRecord.objects.all()

        serializer = EMIRecordSerializer(
            records,
            many=True
        )

        return Response(serializer.data)
