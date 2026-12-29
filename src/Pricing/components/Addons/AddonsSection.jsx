
import "./AddonsSection.css";

export default function AddonsSection({
  addons,
  onSelectedAdon,
  selectedAdons = [],
  billingPeriod,
}) {
  return (
    <section className="addons-section">
      <div className="addons-header">
        <h2>Available Add-ons</h2>
        <span>{selectedAdons.length} selected</span>
      </div>

      <div className="addons-grid">
        {addons.map((addon) => {
          const isSelected = selectedAdons.some(
            (item) => item.id === addon.id
          );

          const price =
            billingPeriod === "yearly"
              ? addon.yearlyPrice
              : addon.monthlyPrice;

          return (
            <label
              key={addon.id}
              className={`addon-card ${
                isSelected ? "selected-addon" : ""
              }`}
            >
              <input
                type="checkbox"
                checked={isSelected}
                onChange={(e) =>
                  onSelectedAdon(addon, e.target.checked)
                }
              />

              <div className="addon-info">
                <h3>{addon.name}</h3>
                <p>{addon.description}</p>
              </div>

              <strong>
                ${price}
                <small>
                  /{billingPeriod === "yearly" ? "yr" : "mo"}
                </small>
              </strong>
            </label>
          );
        })}
      </div>
    </section>
  );
}
