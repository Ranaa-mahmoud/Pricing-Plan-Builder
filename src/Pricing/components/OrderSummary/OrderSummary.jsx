
import "./OrderSummary.css";

export default function OrderSummary({
  selectedPlan,
  selectedAdons = [],
  billingPeriod,
  onContinue,
}) {
  const isYearly = billingPeriod === "yearly";
  const period = isYearly ? "yr" : "mo";

  const getPrice = (item) =>
    Number(isYearly ? item.yearlyPrice : item.monthlyPrice) || 0;

  const basePrice = selectedPlan ? getPrice(selectedPlan) : 0;

  const addonsTotal = selectedAdons.reduce(
    (total, addon) => total + getPrice(addon),
    0
  );

  const finalTotal = basePrice + addonsTotal;

  return (
    <section className="order-summary">

      <h2 className="summary-heading">Order Summary</h2>

      {/* Selected Plan */}
      <div className="summary-section">
        <h4 className="summary-label">SELECTED PLAN</h4>

        {selectedPlan ? (
          <>
            <div className="summary-row">
              <strong>{selectedPlan.name} Plan</strong>

              <strong>
                ${basePrice}<small>/{period}</small>
              </strong>
            </div>

            <p className="billing-period">
              Billing Period:{" "}
              <strong>{isYearly ? "Yearly" : "Monthly"}</strong>
            </p>
          </>
        ) : (
          <p className="empty-message">No plan selected</p>
        )}
      </div>

      <hr className="summary-divider" />

      {/* Selected Add-ons */}
      <div className="summary-section">
        <h4 className="summary-label">
          SELECTED ADD-ONS ({selectedAdons.length})
        </h4>

        {selectedAdons.length > 0 ? (
          selectedAdons.map((addon) => (
            <div className="summary-row addon-row" key={addon.id}>
              <span>{addon.name}</span>

              <span>
                ${getPrice(addon)}/{period}
              </span>
            </div>
          ))
        ) : (
          <p className="empty-message">No add-ons selected</p>
        )}
      </div>

      <hr className="summary-divider" />

      {/* Price Details */}
      <div className="summary-prices">
        <div className="summary-row muted-row">
          <span>Base plan</span>
          <span>${basePrice}/{period}</span>
        </div>

        <div className="summary-row muted-row">
          <span>Add-ons</span>
          <span>${addonsTotal}/{period}</span>
        </div>
      </div>

      <hr className="summary-divider" />

      {/* Final Total */}
      <div className="final-total">
        <strong>Final total</strong>

        <div>
          <strong>${finalTotal}</strong>
          <small>/{period}</small>
        </div>
      </div>

      {/* Continue Button */}
      <button
        className="continue-button"
        disabled={!selectedPlan}
        onClick={onContinue}
      >
        Continue with this plan
        <span>→</span>
      </button>

    </section>
  );
}
