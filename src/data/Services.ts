export type Service = {
  icon: string;
  title: string;
  tagline: string;
  description: string;
  skills: string[];
};

export const services: Service[] = [
  {
    icon: "⚙️",
    title: "BACKEND & CLOUD ENGINEER",
    tagline: "Scalable APIs, cloud-native services & enterprise systems",
    description:
      "Designing resilient backend architectures, middleware services, and cloud solutions that power large-scale e-commerce platforms and business-critical operations.",
    skills: [
      "Node.js",
      "TypeScript",
      "NestJS",
      "Express.js",
      "GraphQL",
      "AWS",
      "PostgreSQL",
      "MongoDB",
      "Redis",
      "Docker",
    ],
  },
  {
    icon: "🛒",
    title: "E-COMMERCE SOLUTION ARCHITECT",
    tagline: "Shopify Plus, enterprise integrations & digital commerce",
    description:
      "Connecting Shopify Plus with ERP, OMS, CRM, loyalty platforms, and third-party services to create seamless commerce experiences across global markets.",
    skills: [
      "Shopify Plus",
      "Checkout Extensions",
      "GraphQL API",
      "SAP",
      "OMS",
      "CRM",
      "MuleSoft",
      "Webhooks",
      "AWS",
      "API Integrations",
    ],
  },
];
