
import jsPDF from "jspdf";
import "./Confirmation.css";

export default function Confirmation({
  selectedPlan,
  selectedAdons,
  onBack,
}) {
  const basePrice = Number(selectedPlan.yearlyPrice || 0);

  const addonsTotal = selectedAdons.reduce(
    (total, addon) => total + Number(addon.yearlyPrice || 0),
    0
  );

  const finalTotal = basePrice + addonsTotal;

  const downloadInvoice = () => {
    const doc = new jsPDF();

    let y = 20;

    doc.setFontSize(20);
    doc.text("RAFIQ SAAS", 20, y);

    y += 15;
    doc.setFontSize(16);
    doc.text("Subscription Invoice", 20, y);

    y += 15;
    doc.setFontSize(11);
    doc.text(`Plan: ${selectedPlan.name}`, 20, y);

    y += 10;
    doc.text("Billing Period: Yearly", 20, y);

    y += 15;
    doc.text("Selected Add-ons:", 20, y);

    y += 10;

    selectedAdons.forEach((addon) => {
      doc.text(
        `${addon.name} - $${addon.yearlyPrice}/yr`,
        25,
        y
      );
      y += 9;
    });

    y += 10;
    doc.line(20, y, 190, y);

    y += 12;
    doc.text(`Base Plan: $${basePrice}/yr`, 20, y);

    y += 10;
    doc.text(`Add-ons: $${addonsTotal}/yr`, 20, y);

    y += 12;
    doc.setFontSize(15);
    doc.text(`Final Total: $${finalTotal}/yr`, 20, y);

    doc.save("Rafiq-SaaS-Invoice.pdf");
  };

  return (
    <main className="confirmation-page">

      <header className="confirmation-header">
        <span>RAFIQ SAAS</span>

        <div className="success-icon">✓</div>

        <h1>Subscription confirmed</h1>

        <p>
          Thank you for subscribing to Rafiq SaaS.
          Your plan is now active and a receipt has been sent to your email.
        </p>

        <span className="confirmation-status">
          ● Order #RF-2025-8492 • Yearly Billing • Active immediately
        </span>
      </header>

      <section className="confirmation-card">

        <p className="section-label">Selected Plan</p>

        <div className="confirmed-plan">
          <div>
            <strong>{selectedPlan.name} Plan</strong>
            <p>Yearly Billing</p>
          </div>

          <strong>${basePrice}/yr</strong>
        </div>

        <hr />

        <p className="section-label">
          Selected Add-ons ({selectedAdons.length})
        </p>

        {selectedAdons.map((addon) => (
          <div className="confirmation-row" key={addon.id}>
            <span>✓ &nbsp; {addon.name}</span>
            <strong>${addon.yearlyPrice}/yr</strong>
          </div>
        ))}

        <hr />

        <div className="confirmation-row">
          <span>Base plan</span>
          <span>${basePrice}/yr</span>
        </div>

        <div className="confirmation-row">
          <span>Add-ons</span>
          <span>${addonsTotal}/yr</span>
        </div>

        <hr />

        <div className="confirmation-total">
          <strong>Final total</strong>
          <strong>${finalTotal}/yr</strong>
        </div>

      </section>

      <div className="confirmation-actions">
        <button onClick={onBack} className="back-button">
          Back to Plans
        </button>

        <button
          onClick={downloadInvoice}
          className="download-button"
        >
          ↓ Download Invoice
        </button>
      </div>

    </main>
  );
}
