import { AllProjects } from "../data/projects";

export async function getProjectFromParams(params: { slug: string[] }) {
  const slug = params.slug?.join("/");

  const project = AllProjects.find((project) => project.slug === slug);

  return project ?? null;
}
