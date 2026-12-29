
import { useState } from "react";
import PricingData from "../data/pricingData";
import "./Pricing.css";

import HeroSection from "./components/HeroSection/HeroSection";
import BillingToggle from "./components/BillingToggle/BillingToggle";
import PlansSection from "./components/Plans/PlansSection";
import AddonsSection from "./components/Addons/AddonsSection";
import OrderSummary from "./components/OrderSummary/OrderSummary";
import Confirmation from "../Confirmation/Confirmation";

export default function Pricing() {
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [selectedAdons, setSelectedAdons] = useState([]);
  const [billingPeriod, setBillingPeriod] = useState("yearly");
  const [showConfirmation, setShowConfirmation] = useState(false);

  const handleSelectedAdon = (addon, checked) => {
    if (checked) {
      setSelectedAdons((prev) =>
        prev.some((item) => item.id === addon.id)
          ? prev
          : [...prev, addon]
      );
    } else {
      setSelectedAdons((prev) =>
        prev.filter((item) => item.id !== addon.id)
      );
    }
  };

  if (showConfirmation) {
    return (
      <Confirmation
        selectedPlan={selectedPlan}
        selectedAdons={selectedAdons}
        billingPeriod={billingPeriod}
        onBack={() => setShowConfirmation(false)}
      />
    );
  }

  return (
    <div className="container">
      <HeroSection />

      <BillingToggle
        billingPeriod={billingPeriod}
        setBillingPeriod={setBillingPeriod}
      />

      <main className="pricing-layout">
        <div className="pricing-content">

          <PlansSection
            plans={PricingData.plans}
            selectedPlan={selectedPlan}
            onSelectedPlan={setSelectedPlan}
            billingPeriod={billingPeriod}
          />

          <AddonsSection
            addons={PricingData.addons}
            selectedAdons={selectedAdons}
            onSelectedAdon={handleSelectedAdon}
            billingPeriod={billingPeriod}
          />

        </div>

        <OrderSummary
          selectedPlan={selectedPlan}
          selectedAdons={selectedAdons}
          billingPeriod={billingPeriod}
          onContinue={() => setShowConfirmation(true)}
        />
      </main>
    </div>
  );
}
