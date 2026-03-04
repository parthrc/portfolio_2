import { getProjectFromParams } from "@/src/lib/getProject";
import { Metadata } from "next";
import { notFound } from "next/navigation";

interface WorkPageProps {
  params: Promise<{
    slug: string[];
  }>;
}

// SEO
export async function generateMetadata({
  params,
}: WorkPageProps): Promise<Metadata> {
  const resolvedParams = await params;
  const project = await getProjectFromParams(resolvedParams);

  if (!project) return {};

  return {
    title: project.title,
    description: project.description,
    openGraph: {
      title: project.title,
      description: project.description,
      type: "article",
      url: `/work/${project.slug}`,
    },
  };
}

export default async function WorkPage({ params }: WorkPageProps) {
  const resolvedParams = await params;

  const project = await getProjectFromParams(resolvedParams);

  console.log("params:", resolvedParams);

  if (!project || !project.isPublished) {
    notFound();
  }

  return (
    <div className="border py-8 min-h-screen max-w-screen-lg flex flex-col mx-auto prose dark:prose-invert px-12 sm:px-10">
      <h1 className="mb-2">{project.title}</h1>

      {project.description && (
        <p className="text-muted-foreground">{project.description}</p>
      )}

      <div className="flex gap-x-4 mt-6">
        {project.demoUrl && project.demoUrl !== "#" && (
          <a
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 border rounded-md hover:bg-muted"
          >
            Visit Demo
          </a>
        )}

        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 border rounded-md hover:bg-muted"
          >
            Github
          </a>
        )}
      </div>
    </div>
  );
}
