export type Project = {
  slug: string;
  title: string;
  description: string;
  kind: "Client work" | "Personal project";
  stack: string[];
  sections: { heading: string; body: string }[];
  imageUrl?: string;
  siteUrl?: string;
  siteLabel?: string;
  githubUrl?: string;
  isFeatured?: boolean;
  isPublished: boolean;
};
