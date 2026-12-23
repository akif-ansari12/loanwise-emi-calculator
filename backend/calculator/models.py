from django.db import models


class EMIRecord(models.Model):
    principal = models.DecimalField(max_digits=15, decimal_places=2)
    annual_interest_rate = models.DecimalField(max_digits=5, decimal_places=2)
    tenure_months = models.PositiveIntegerField()

    monthly_emi = models.DecimalField(max_digits=15, decimal_places=2)
    total_interest = models.DecimalField(max_digits=15, decimal_places=2)
    total_payment = models.DecimalField(max_digits=15, decimal_places=2)

    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        ordering = ['-created_at']

    def __str__(self):
        return f"EMI Record - {self.principal}"

