
import { useState } from "react";
import { Calculator, RotateCcw } from "lucide-react";
import { calculateEMI } from "../services/api";

function LoanForm({ onCalculationSuccess }) {
  const [formData, setFormData] = useState({
    principal: "1000000",
    annual_interest_rate: "10",
    tenure_months: "120",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const principal = Number(formData.principal);
    const rate = Number(formData.annual_interest_rate);
    const tenure = Number(formData.tenure_months);

    if (!Number.isFinite(principal) || principal <= 0) {
      setError("Please enter a valid loan amount.");
      return;
    }

    if (!Number.isFinite(rate) || rate < 0 || rate > 100) {
      setError("Interest rate must be between 0 and 100.");
      return;
    }

    if (!Number.isInteger(tenure) || tenure < 1 || tenure > 360) {
      setError("Tenure must be between 1 and 360 months.");
      return;
    }

    try {
      setLoading(true);

      const result = await calculateEMI({
        principal,
        annual_interest_rate: rate,
        tenure_months: tenure,
      });

      onCalculationSuccess(result);
    } catch (err) {
      const data = err.response?.data;

      if (data && typeof data === "object") {
        const firstError = Object.values(data).flat()[0];
        setError(firstError || "Unable to calculate EMI.");
      } else {
        setError("Unable to connect to the server. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setFormData({
      principal: "",
      annual_interest_rate: "",
      tenure_months: "",
    });
    setError("");
  };

  return (
    <form className="loan-form" onSubmit={handleSubmit}>
      <div className="form-field">
        <label htmlFor="principal">Loan Amount (₹)</label>
        <input
          id="principal"
          type="number"
          name="principal"
          min="0.01"
          step="0.01"
          value={formData.principal}
          onChange={handleChange}
          placeholder="Enter loan amount"
        />
      </div>

      <div className="form-field">
        <label htmlFor="annual_interest_rate">
          Annual Interest Rate (%)
        </label>
        <input
          id="annual_interest_rate"
          type="number"
          name="annual_interest_rate"
          min="0"
          max="100"
          step="0.01"
          value={formData.annual_interest_rate}
          onChange={handleChange}
          placeholder="Enter interest rate"
        />
      </div>

      <div className="form-field">
        <label htmlFor="tenure_months">Loan Tenure (Months)</label>
        <input
          id="tenure_months"
          type="number"
          name="tenure_months"
          min="1"
          max="360"
          step="1"
          value={formData.tenure_months}
          onChange={handleChange}
          placeholder="Enter tenure in months"
        />
      </div>

      {error && <p className="form-error">{error}</p>}

      <div className="form-actions">
        <button type="submit" disabled={loading}>
          <Calculator size={18} />
          {loading ? "Calculating..." : "Calculate EMI"}
        </button>

        <button type="button" className="reset-button" onClick={handleReset}>
          <RotateCcw size={17} />
          Reset
        </button>
      </div>
    </form>
  );
}

export default LoanForm;
