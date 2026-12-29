
import "./PlansSection.css";

export default function PlansSection({
  plans,
  onSelectedPlan,
  selectedPlan,
  billingPeriod,
}) {
  return (
    <section className="plans-section">
      <h2 className="plans-heading">Plans</h2>

      <div className="plans-grid">
        {plans.map((plan) => {
          const isSelected = selectedPlan?.id === plan.id;

          const price =
            billingPeriod === "yearly"
              ? plan.yearlyPrice
              : plan.monthlyPrice;

          return (
            <div
              key={plan.id}
              className={`plan-card ${isSelected ? "active" : ""}`}
            >
              {isSelected && (
                <span className="recommended-badge">
                  RECOMMENDED
                </span>
              )}

              <h3 className="plan-name">{plan.name}</h3>

              <p className="plan-description">
                {plan.description}
              </p>

              <div className="plan-price">
                <h2>${price}</h2>
                <span>
                  /{billingPeriod === "yearly" ? "yr" : "mo"}
                </span>
              </div>

              <p className="plan-billing">
                {billingPeriod === "yearly"
                  ? `Billed annually ($${plan.yearlyPrice}/yr)`
                  : `Billed monthly ($${plan.monthlyPrice}/mo)`}
              </p>

              <hr className="plan-divider" />

              <h4 className="features-heading">
                INCLUDED FEATURES:
              </h4>

              <ul className="plan-features">
                {plan.features.map((feature, index) => (
                  <li key={index}>
                    <span className="feature-check">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>

              <button
                onClick={() => onSelectedPlan(plan)}
                className="plan-button"
              >
                {isSelected
                  ? "✓ Selected Plan"
                  : `Select ${plan.name}`}
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}
