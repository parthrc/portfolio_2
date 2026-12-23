import { Button } from "@/components/ui/button";
import { Project } from "@/src/types";
import { SquareArrowOutUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function ProjectCard({ project }: { project: Project }) {
  const pageUrl = `/work/${project.slug}`;

  return (
    <div className="flex flex-col w-full gap-y-2 py-4 px-3 bg-white dark:bg-black border border-neutral-800 dark:border-neutral-700">
      <Link
        href={pageUrl}
        aria-label={project.title}
        className="relative block aspect-video w-full border overflow-hidden"
      >
        {project.imageUrl ? (
          <Image
            src={project.imageUrl}
            alt={`${project.title} in use`}
            fill
            unoptimized
            className="object-cover object-top hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <span className="flex h-full flex-col items-center justify-center gap-y-3 bg-neutral-100 dark:bg-neutral-900 p-6 text-center hover:scale-105 transition-transform duration-300">
            <span className="text-2xl lg:text-3xl font-bold uppercase">
              {project.title.split(":")[0]}
            </span>
            <span className="text-sm font-light">
              {project.stack.slice(0, 3).join(" / ")}
            </span>
          </span>
        )}
      </Link>

      <p className="mt-2 text-xs uppercase text-muted-foreground">
        {project.kind}
      </p>
      <Link
        href={pageUrl}
        className="sm:text-lg lg:text-xl font-semibold hover:underline underline-offset-2"
      >
        {project.title}
      </Link>
      <p className="font-light">{project.description}</p>

      <div className="flex gap-x-2 items-start mt-auto pt-3 pb-2">
        <Button asChild variant="outline">
          <Link href={pageUrl}>Read more</Link>
        </Button>
        {project.siteUrl && (
          <Button asChild variant="outline">
            <a href={project.siteUrl} rel="noopener noreferrer" target="_blank">
              {project.siteLabel} <SquareArrowOutUpRight className="h-4 w-4" />
            </a>
          </Button>
        )}
        {project.githubUrl && (
          <Button asChild variant="outline">
            <a href={project.githubUrl} rel="noopener noreferrer" target="_blank">
              Code
            </a>
          </Button>
        )}
      </div>
    </div>
  );
}
