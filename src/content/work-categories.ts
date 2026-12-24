import type { WorkCategoryId } from "@/types/project";

export interface WorkCategory {
  id: WorkCategoryId;
  title: string;
}

// Membership is derived directly from each project's `categories` in `src/content/projects.ts`.
export const workCategories: readonly WorkCategory[] = [
  { id: "all", title: "All work" },
  { id: "custom-development", title: "Custom development" },
  { id: "business-websites", title: "Business websites" },
  { id: "ecommerce", title: "E-commerce" },
  { id: "brand-identity", title: "Brand identity" },
  { id: "creative-marketing", title: "Creative & marketing" },
] as const;
