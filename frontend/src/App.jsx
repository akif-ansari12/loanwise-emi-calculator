
import { useState } from "react";
import Navbar from "./components/Navbar";
import LoanForm from "./components/LoanForm";
import HistoryTable from "./components/HistoryTable";
import "./App.css";

function formatCurrency(value) {
  return Number(value).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

function App() {
  const [calculation, setCalculation] = useState(null);

  return (
    <div className="app">
      <Navbar />

      <main className="main-container">
        {/* Hero Section */}
        <section className="hero">
          <span className="hero-tag">SMART LOAN PLANNING</span>

          <h1>
            Calculate your loan EMI
            <br />
            <span>Plan your future better.</span>
          </h1>

          <p>
            Get accurate monthly EMI estimates and understand
            your total loan repayment before making a decision.
          </p>
        </section>

        {/* EMI Calculator Section */}
        <section id="calculator" className="calculator-section">
          <h2>EMI Calculator</h2>
          <p>Enter your loan details to calculate your EMI.</p>

          <LoanForm onCalculationSuccess={setCalculation} />

          {/* EMI Result Dashboard */}
          {calculation && (
            <div className="result-preview">
              <div className="result-heading">
                <div>
                  <span className="result-tag">CALCULATION COMPLETE</span>
                  <h2>Loan Summary</h2>
                  <p className="result-subtitle">
                    Your loan repayment breakdown
                  </p>
                </div>
              </div>

              <div className="result-cards">
                <div className="result-card primary-result">
                  <span>Monthly EMI</span>
                  <h3>
                    ₹{formatCurrency(calculation.monthly_emi)}
                  </h3>
                  <p>Your monthly installment</p>
                </div>

                <div className="result-card">
                  <span>Total Interest</span>
                  <h3>
                    ₹{formatCurrency(calculation.total_interest)}
                  </h3>
                  <p>Total interest payable</p>
                </div>

                <div className="result-card">
                  <span>Total Payment</span>
                  <h3>
                    ₹{formatCurrency(calculation.total_payment)}
                  </h3>
                  <p>Principal + Interest</p>
                </div>
              </div>
            </div>
          )}
        </section>

        {/* Calculation History */}
        <section id="history" className="history-section">
          <HistoryTable />
        </section>
      </main>
    </div>
  );
}

export default App;
