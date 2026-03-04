import { Button } from "@/components/ui/button";
import { SquareArrowOutUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface ProjectCardProps {
  title?: string;
  demoUrl: string;
  imageUrl: string;
  slug: string;
}

export default function ProjectCard({
  title,
  demoUrl,
  imageUrl,
  slug,
}: ProjectCardProps) {
  const blogUrl = `/work/${slug}`;

  return (
    <div className="flex flex-col items-center justify-center w-full relative gap-y-2 py-4 px-3 bg-white dark:bg-black border border-neutral-800 dark:border-neutral-700">
      <Link href={blogUrl} className="border overflow-hidden">
        <Image
          src={imageUrl}
          alt={title ?? "project"}
          height={500}
          width={500}
          className="object-cover hover:scale-105 transition-transform duration-300 cursor-pointer"
        />
      </Link>

      <Link
        href={blogUrl}
        className="sm:text-lg lg:text-xl font-semibold my-2 2xl:pl-12 w-full hover:underline underline-offset-2"
      >
        {title}
      </Link>

      <div className="flex gap-x-2 items-start w-full my-2 2xl:pl-12">
        {demoUrl && demoUrl !== "#" && (
          <Link href={demoUrl} rel="noopener noreferrer" target="_blank">
            <Button variant="outline" className="flex gap-x-2 items-center">
              Visit <SquareArrowOutUpRight className="h-4 w-4" />
            </Button>
          </Link>
        )}

        <Link href={blogUrl}>
          <Button variant="outline">Read more</Button>
        </Link>
      </div>
    </div>
  );
}
