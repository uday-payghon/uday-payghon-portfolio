export type ClientWork = {
  name: string;
  initials: string;
  role: string;
  projectTitle: string;
  quote: string;
  liveLink?: string;
  proofImage?: string;
  verified: boolean;
  deliveryTag: string;
};

export const clients: ClientWork[] = [
  {
    name: "Mrs. Varsha Ekhande",
    initials: "VE",
    role: "Project Client • Smart Traffic",
    projectTitle: "Smart Traffic Management System",
    quote:
      "Uday delivered our traffic monitoring dashboard on time with a clean interface, live Firebase hosting, and smooth signal-status views. Communication was clear from start to finish.",
    liveLink: "https://smart-traffics-management.web.app/",
    proofImage: "/proofs/varsha-proof.png",
    verified: true,
    deliveryTag: "₹15,000 • Payment Verified",
  },
  {
    name: "Mr. Arun Kamble",
    initials: "AK",
    role: "Project Client • FinTech Security",
    projectTitle: "UPI Fraud Detection System",
    quote:
      "Great experience working with Uday. He built the complete authentication and admin fraud-detection workflow cleanly, hosted it reliably, and explained every step clearly.",
    liveLink: "https://ai-uip-fraud-detection.web.app/",
    verified: true,
    deliveryTag: "₹17,000 • Live Deployment",
  },
  {
    name: "Mitray Energy Solutions",
    initials: "ME",
    role: "Solar & Renewable Energy Pvt. Ltd.",
    projectTitle: "Company Website & Deployment",
    quote:
      "Uday led the website build and deployment with professionalism. Our service pages, solar positioning, and customer contact flows went live smoothly and look sharp on mobile and desktop.",
    liveLink: "https://www.mitrayenergysolutions.com/",
    verified: true,
    deliveryTag: "Team Lead • Hostinger Live",
  },
];
