import { useEffect, useState } from "react";
import { getEMIHistory } from "../services/api";


function HistoryTable() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchHistory = async () => {
    try {
      setLoading(true);
      const data = await getEMIHistory();
      setHistory(data);
      setError("");
    } catch (err) {
      setError("Unable to load calculation history.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  if (loading) return <p>Loading history...</p>;

  if (error) return <p>{error}</p>;

  return (
    <div className="history-table-container">
      <h2>Recent Calculations</h2>

      {history.length === 0 ? (
        <p>No calculations found. Calculate your first EMI!</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Loan Amount</th>
              <th>Interest Rate</th>
              <th>Tenure</th>
              <th>Monthly EMI</th>
              <th>Total Interest</th>
            </tr>
          </thead>

          <tbody>
            {history.map((item) => (
              <tr key={item.id}>
                <td>₹{Number(item.principal).toLocaleString("en-IN")}</td>
                <td>{item.annual_interest_rate}%</td>
                <td>{item.tenure_months} months</td>
                <td>₹{Number(item.monthly_emi).toLocaleString("en-IN")}</td>
                <td>₹{Number(item.total_interest).toLocaleString("en-IN")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default HistoryTable;