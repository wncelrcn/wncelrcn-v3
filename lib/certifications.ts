export interface IssuerLogo {
  src: string;
  width: number;
  height: number;
}

export const issuerLogos = {
  IBM: { src: "/logos/ibm.svg", width: 65, height: 26 },
  NVIDIA: { src: "/logos/nvidia.svg", width: 131, height: 25 },
  Databricks: { src: "/logos/databricks.svg", width: 145, height: 23 },
  MongoDB: { src: "/logos/mongodb.svg", width: 114, height: 30 },
  CompTIA: { src: "/logos/comptia.svg", width: 101, height: 22 },
  Google: { src: "/logos/google.svg", width: 91, height: 30 },
  DataCamp: { src: "/logos/datacamp.svg", width: 26, height: 34 },
  "Amazon Web Services": { src: "/logos/aws.svg", width: 54, height: 32 },
} satisfies Record<string, IssuerLogo>;

export type Issuer = keyof typeof issuerLogos;

export interface Certification {
  id: string;
  title: string;
  issuer: Issuer;
  issued: string;
  href: string;
  cta?: string;
}

export const VIEW_CERTIFICATION_LABEL = "View Certification";

export function certificationCta(certification: Certification): string {
  return certification.cta ?? VIEW_CERTIFICATION_LABEL;
}

export const certifications: Certification[] = [
  {
    id: "aws-cloud-practitioner-essentials",
    title: "AWS Cloud Practitioner Essentials",
    issuer: "Amazon Web Services",
    issued: "2026-10",
    href: "/certificates/aws-cloud-practitioner-essentials.pdf",
  },
  {
    id: "ibm-machine-learning",
    title: "IBM Machine Learning Professional Certificate",
    issuer: "IBM",
    issued: "2026-07",
    href: "https://www.coursera.org/account/accomplishments/specialization/V2012A3I6KSE",
  },
  {
    id: "ibm-ai-developer",
    title: "IBM AI Developer Professional Certificate",
    issuer: "IBM",
    issued: "2026-07",
    href: "https://www.credly.com/badges/67b7fae4-52d4-4d0c-a0ee-4a24fe25d76f",
  },
  {
    id: "databricks-ai-agents",
    title: "AI Agent Fundamentals",
    issuer: "Databricks",
    issued: "2026-07",
    href: "https://credentials.databricks.com/88a0442c-6834-492e-86bc-b083281e9e97",
  },
  {
    id: "databricks-generative-ai",
    title: "Generative AI Fundamentals",
    issuer: "Databricks",
    issued: "2026-07",
    href: "https://credentials.databricks.com/db7ebf92-be7c-495e-9d53-f60e30f440ff",
  },
  {
    id: "mongodb-ai-agents",
    title: "AI Agents with MongoDB",
    issuer: "MongoDB",
    issued: "2026-05",
    href: "https://www.credly.com/badges/43f29d97-32de-4ad8-ba41-edb3857b18af",
  },
  {
    id: "mongodb-rag",
    title: "RAG with MongoDB",
    issuer: "MongoDB",
    issued: "2026-05",
    href: "https://www.credly.com/badges/b8d082a7-62b3-410e-bc3c-a2dc838833aa",
  },
  {
    id: "mongodb-vector-search",
    title: "Vector Search Fundamentals",
    issuer: "MongoDB",
    issued: "2026-04",
    href: "https://www.credly.com/badges/72e84881-33a8-45b3-870a-a2457b53d611",
  },
  {
    id: "databricks-fundamentals",
    title: "Databricks Fundamentals",
    issuer: "Databricks",
    issued: "2026-01",
    href: "https://credentials.databricks.com/53c11122-7833-4bd3-8b74-015d75fc79b5",
  },
  {
    id: "comptia-tech-plus",
    title: "CompTIA Tech+",
    issuer: "CompTIA",
    issued: "2025-12",
    href: "https://www.credly.com/badges/4fc1e2e3-90ae-4764-b2cc-9d49b52ea505",
  },
  {
    id: "datacamp-python-data",
    title: "Python Data Fundamentals",
    issuer: "DataCamp",
    issued: "2025-08",
    href: "https://www.datacamp.com/completed/statement-of-accomplishment/track/9af872905102375f14edebb179f79c570559da84",
  },
  {
    id: "nvidia-deep-learning",
    title: "Fundamentals of Deep Learning",
    issuer: "NVIDIA",
    issued: "2025-06",
    href: "https://learn.nvidia.com/certificates?id=gH1KSkwERBmV_YIlSDp0VA",
  },
  {
    id: "google-cloud-foundations",
    title: "Google Cloud Computing Foundations",
    issuer: "Google",
    issued: "2024-06",
    href: "https://www.credly.com/badges/7a4cd574-5474-4155-94aa-10b92bc854e1",
  },
];
