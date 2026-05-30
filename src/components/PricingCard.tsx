import type { Plan } from "../config/plans";

type PricingCardProps = {
  plan: Plan;
};

export default function PricingCard({ plan }: PricingCardProps) {
  return (
    <div
      style={{
        flex: "1 1 260px",
        maxWidth: 320,
        border: plan.featured ? "2px solid #4f46e5" : "1px solid #e5e7eb",
        borderRadius: 12,
        padding: "1.5rem",
        background: "#fff",
        boxShadow: plan.featured
          ? "0 10px 25px rgba(79, 70, 229, 0.15)"
          : "0 1px 3px rgba(0, 0, 0, 0.08)",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {plan.featured && (
        <span
          style={{
            alignSelf: "flex-start",
            background: "#4f46e5",
            color: "#fff",
            fontSize: "0.75rem",
            fontWeight: 600,
            padding: "0.2rem 0.6rem",
            borderRadius: 999,
            marginBottom: "0.75rem",
          }}
        >
          Most popular
        </span>
      )}

      <h3 style={{ margin: 0, fontSize: "1.25rem" }}>{plan.name}</h3>

      <div style={{ margin: "0.75rem 0 1rem" }}>
        <span style={{ fontSize: "2rem", fontWeight: 700 }}>{plan.price}</span>
        <span style={{ color: "#6b7280" }}>{plan.period}</span>
      </div>

      <ul
        style={{
          listStyle: "none",
          padding: 0,
          margin: "0 0 1.5rem",
          display: "flex",
          flexDirection: "column",
          gap: "0.5rem",
          flex: 1,
        }}
      >
        {plan.features.map((feature) => (
          <li key={feature} style={{ display: "flex", gap: "0.5rem" }}>
            <span style={{ color: "#4f46e5" }} aria-hidden>
              ✓
            </span>
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <button
        type="button"
        style={{
          width: "100%",
          padding: "0.75rem 1rem",
          borderRadius: 8,
          border: "none",
          cursor: "pointer",
          fontWeight: 600,
          background: plan.featured ? "#4f46e5" : "#111827",
          color: "#fff",
        }}
      >
        {plan.cta}
      </button>
    </div>
  );
}
