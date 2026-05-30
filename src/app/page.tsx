import PricingCard from "../components/PricingCard";
import { PLANS } from "../config/plans";

export default function Home() {
  return (
    <main style={{ padding: "2rem", fontFamily: "system-ui" }}>
      <h1>Skills Demo</h1>
      <p>Placeholder home page for the AI coding skills demo.</p>

      <section style={{ marginTop: "3rem" }}>
        <h2>Pricing</h2>
        <p style={{ color: "#6b7280" }}>Choose the plan that fits your team.</p>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "1.5rem",
            marginTop: "1.5rem",
            alignItems: "stretch",
          }}
        >
          {PLANS.map((plan) => (
            <PricingCard key={plan.name} plan={plan} />
          ))}
        </div>
      </section>
    </main>
  );
}
