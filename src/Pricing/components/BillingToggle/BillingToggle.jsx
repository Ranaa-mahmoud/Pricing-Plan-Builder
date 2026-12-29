
import "./BillingToggle.css";

export default function BillingToggle({
  billingPeriod,
  setBillingPeriod,
}) {
  return (
    <div className="billing-toggle">
      <button
        className={`billing-btn monthly-btn ${
          billingPeriod === "monthly" ? "active" : ""
        }`}
        onClick={() => setBillingPeriod("monthly")}
      >
        Monthly
      </button>

      <button
        className={`billing-btn yearly-btn ${
          billingPeriod === "yearly" ? "active" : ""
        }`}
        onClick={() => setBillingPeriod("yearly")}
      >
        Yearly

        <span className="discount-badge">Save 17%</span>
      </button>
    </div>
  );
}
