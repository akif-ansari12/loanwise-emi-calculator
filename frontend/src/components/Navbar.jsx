
import { Landmark, Calculator, History } from "lucide-react";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-brand">
        <div className="brand-icon">
          <Landmark size={22} />
        </div>
        <span>LoanWise</span>
      </div>

      <div className="nav-links">
        <a href="#calculator">
          <Calculator size={17} />
          Calculator
        </a>

        <a href="#history">
          <History size={17} />
          History
        </a>
      </div>
    </nav>
  );
}

export default Navbar;
