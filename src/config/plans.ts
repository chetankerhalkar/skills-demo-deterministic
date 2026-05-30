export type Plan = {
  name: string;
  price: string;
  period: string;
  features: string[];
  cta: string;
  featured: boolean;
};

export const PLANS: Plan[] = [
  {
    name: "Basic",
    price: "$9",
    period: "/mo",
    features: ["1 project", "Community support", "1 GB storage", "Basic analytics"],
    cta: "Get started",
    featured: false,
  },
  {
    name: "Pro",
    price: "$29",
    period: "/mo",
    features: [
      "Unlimited projects",
      "Priority support",
      "50 GB storage",
      "Advanced analytics",
      "Team collaboration",
    ],
    cta: "Start free trial",
    featured: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    features: [
      "Everything in Pro",
      "Dedicated support",
      "Unlimited storage",
      "SSO & audit logs",
      "Custom SLAs",
    ],
    cta: "Contact sales",
    featured: false,
  },
];
