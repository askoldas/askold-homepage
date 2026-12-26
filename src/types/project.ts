export type ProjectDiscipline = "design" | "development" | "ecommerce" | "seo" | "optimization";

export type WorkCategoryId =
  | "all"
  | "custom-development"
  | "business-websites"
  | "ecommerce"
  | "brand-identity"
  | "creative-marketing";

export type ProjectCategory = Exclude<WorkCategoryId, "all">;
export type CasePresentationMode = "systems" | "identity" | "creative" | "business";

export interface ProjectEvidence {
  title: string;
  source: string;
  verifiedOn: string;
  note?: string;
}
export interface VerifiedProjectResult {
  metricDefinition: string;
  unit: string;
  label: string;
  value: string;
  baseline?: string;
  period: string;
  evidence: ProjectEvidence;
  publicationApproved: true;
}
export interface ProjectImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}
export interface ProjectLink {
  label: string;
  href: string;
}
export interface Project {
  /** Stable identifier independent of translated URL slugs. */
  id: string;
  slug: string;
  title: string;
  summary: string;
  disciplines: readonly ProjectDiscipline[];
  categories: readonly ProjectCategory[];
  presentationMode?: CasePresentationMode;
  workOrder: number;
  featuredInCarousel?: boolean;
  coverPosition?: string;
  year?: string;
  role?: string;
  stack?: readonly string[];
  websiteUrl?: string;
  links?: readonly ProjectLink[];
  cover?: ProjectImage;
  evidence?: readonly ProjectEvidence[];
  evidenceNote?: string;
  // Omit results until evidence, reporting dates and publication approval exist.
  results?: readonly VerifiedProjectResult[];
}
