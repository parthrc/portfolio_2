import PageTitle from "@/src/components/page-title";
import { AllProjects } from "@/src/data/projects";
import type { Metadata } from "next";
import ProjectCard from "./_components/project-card";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Client work and personal projects by Parth Chawande, built with React, Next.js, Python and Django.",
};

export default function WorkPage() {
  const projects = AllProjects.filter((p) => p.isPublished);

  return (
    <div className="flex min-h-screen w-full flex-col items-center border">
      <PageTitle title="my work" />

      <div className="md:py-[5rem] py-12 px-6 w-full flex items-center justify-center border-b border-neutral-800 dark:border-neutral-700">
        <p className="max-w-screen-sm sm:text-lg lg:text-xl font-light">
          Selected client work and personal projects.
        </p>
      </div>

      {/* Projects grid */}
      <div className="grid grid-cols-1 w-full md:grid-cols-2 xl:grid-cols-3 bg-white dark:bg-black">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </div>
  );
}
