from django.urls import path
from .views import EMICalculatorView, EMIHistoryView

urlpatterns = [
    path("calculate/", EMICalculatorView.as_view(), name="calculate-emi"),
    path("history/", EMIHistoryView.as_view(), name="emi-history"),
]