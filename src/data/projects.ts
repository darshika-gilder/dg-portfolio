export type Project = {
  id: string;
  title: string;
  type: string;
  description: string;
  stack: string;
};

export const projects: Project[] = [
  {
    id: "01",
    title: "Global Shopify Plus Ecosystem",
    type: "Enterprise Commerce Platform",
    description:
      "Supported and enhanced a large-scale Shopify Plus ecosystem across 10 APAC markets, delivering middleware services, checkout customizations, loyalty integrations, and enterprise system connectivity.",
    stack:
      "Shopify Plus, Node.js, NestJS, TypeScript, GraphQL, AWS Lambda, New Relic, SAP ERP, OMS, CRM, MuleSoft",
  },
  {
    id: "02",
    title: "Retailer Integration Platform",
    type: "Shopify Application",
    description:
      "Built a scalable Shopify application enabling retailers to synchronize products, manage orders, automate inventory updates, and handle subscription-based services through external systems.",
    stack:
      "Node.js, Express.js, TypeScript, Prisma, Redis, GraphQL API, Shopify SDK, AWS, Docker, Nginx",
  },
  {
    id: "03",
    title: "Marketplace Sales Channel",
    type: "Shopify Embedded App",
    description:
      "Developed an embedded Shopify sales channel allowing suppliers to publish products, manage inventory, and streamline marketplace operations through a centralized commerce platform.",
    stack:
      "Node.js, TypeScript, Shopify SDK, Prisma, Redis, GraphQL API, AWS, Docker",
  },
];
