import { Code2, Gauge, ShieldCheck, Smartphone } from "lucide-react";

export type ServicePlan = {
  title: string;
  description: string;
  price: string;
  features: string[];
  badge?: string;
  popular?: boolean;
  icon: typeof Code2;
};

export const services: ServicePlan[] = [
  {
    title: "Web Development",
    description:
      "Premium websites and scalable web apps for portfolios, businesses, and product launches.",
    price: "₹5,000 – ₹25,000+",
    features: ["Portfolio websites", "Business websites", "Full-stack web apps"],
    badge: "Best for startups",
    popular: true,
    icon: Code2,
  },
  {
    title: "App Development",
    description:
      "Android apps, AI-powered app ideas, and custom mobile solutions with clean UX.",
    price: "₹10,000 – ₹50,000+",
    features: ["Android apps", "AI-based apps", "Custom solutions"],
    badge: "Product builds",
    icon: Smartphone,
  },
  {
    title: "Security & VAPT",
    description:
      "Practical vulnerability testing for websites, apps, and early-stage digital products.",
    price: "₹3,000 – ₹20,000+",
    features: [
      "Website vulnerability testing",
      "App security testing",
      "Basic penetration testing",
    ],
    badge: "Cyber audit",
    icon: ShieldCheck,
  },
  {
    title: "Website Security & Optimization",
    description:
      "Performance, bug fixing, and hardening for sites that need to become faster and safer.",
    price: "₹3,000 – ₹15,000+",
    features: ["Performance optimization", "Bug fixing", "Security hardening"],
    badge: "Speed + safety",
    icon: Gauge,
  },
];

export const budgetOptions = [
  "₹3,000 – ₹5,000",
  "₹5,000 – ₹10,000",
  "₹10,000 – ₹25,000",
  "₹25,000 – ₹50,000",
  "₹50,000+",
  "Need guidance",
];
