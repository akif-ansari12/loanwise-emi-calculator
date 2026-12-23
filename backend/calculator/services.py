
def calculate_emi(principal, annual_interest_rate, tenure_months):
    """
    Calculate monthly EMI, total interest and total repayment.
    """

    monthly_rate = annual_interest_rate / (12 * 100)

    if monthly_rate == 0:
        emi = principal / tenure_months
    else:
        factor = (1 + monthly_rate) ** tenure_months

        emi = (
            principal * monthly_rate * factor
        ) / (factor - 1)

    total_payment = emi * tenure_months
    total_interest = total_payment - principal

    return {
        "principal": round(principal, 2),
        "monthly_emi": round(emi, 2),
        "total_interest": round(total_interest, 2),
        "total_payment": round(total_payment, 2),
    }
