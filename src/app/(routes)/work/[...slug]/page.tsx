import { Button } from "@/components/ui/button";
import { getProjectFromParams } from "@/src/lib/getProject";
import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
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
      images: "/opengraph-image",
    },
  };
}

export default async function WorkPage({ params }: WorkPageProps) {
  const resolvedParams = await params;
  const project = await getProjectFromParams(resolvedParams);

  if (!project || !project.isPublished) {
    notFound();
  }

  return (
    <article className="border-x py-10 min-h-screen max-w-screen-md flex flex-col mx-auto px-6 sm:px-10">
      <Link href="/work" className="text-sm hover:underline underline-offset-2">
        ← All work
      </Link>

      <p className="mt-8 text-xs uppercase text-muted-foreground">
        {project.kind}
      </p>
      <h1 className="mt-2 text-3xl sm:text-5xl font-bold">{project.title}</h1>
      <p className="mt-4 sm:text-xl font-light">{project.description}</p>

      {(project.siteUrl || project.githubUrl) && (
        <div className="flex gap-x-3 mt-6">
          {project.siteUrl && (
            <Button asChild>
              <a href={project.siteUrl} target="_blank" rel="noopener noreferrer">
                {project.siteLabel}
              </a>
            </Button>
          )}
          {project.githubUrl && (
            <Button asChild variant="outline">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                View code
              </a>
            </Button>
          )}
        </div>
      )}

      {project.imageUrl && (
        <Image
          src={project.imageUrl}
          alt={`${project.title} in use`}
          width={960}
          height={500}
          unoptimized
          className="mt-8 w-full h-auto border"
        />
      )}

      {project.sections.map((section) => (
        <section key={section.heading} className="mt-8">
          <h2 className="text-xl font-semibold">{section.heading}</h2>
          <p className="mt-2 sm:text-lg font-light">{section.body}</p>
        </section>
      ))}

      <section className="mt-8">
        <h2 className="text-xl font-semibold">Built with</h2>
        <ul className="mt-3 flex flex-wrap gap-2">
          {project.stack.map((item) => (
            <li key={item} className="border px-3 py-1 text-sm">
              {item}
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
