import { Button } from "@/components/ui/button";
import { AllProjects } from "@/src/data/projects";
import { site } from "@/src/data/site";
import Link from "next/link";
import ProjectCard from "../../(routes)/work/_components/project-card";

const paraStyle = "md:text-xl font-light";

export default function HomeSection() {
  const featured = AllProjects.filter((p) => p.isPublished && p.isFeatured);

  return (
    <div className="flex w-full items-center flex-col pt-[5rem]">
      <div className="flex items-center flex-col gap-y-2 md:gap-y-4 px-6 text-center">
        <p className={paraStyle}>
          👋 hello, I am <span className="font-semibold">{site.name}</span>, a
        </p>
        <h1 className="flex flex-col gap-y-2 md:gap-y-4 whitespace-nowrap text-5xl font-bold uppercase font-oswald sm:text-8xl lg:text-9xl">
          <span>Full-Stack</span> <span>Developer</span>
        </h1>
        <p className={paraStyle}>
          🌏 based in Mumbai, India. Open to remote and Mumbai roles.
        </p>
        <p className={`${paraStyle} max-w-screen-md mt-4`}>
          I build web applications with React, Next.js, Node.js and Python. Most
          recently, I led a three-person team that took a training platform to
          market in 12 months.
        </p>
        <div className="flex flex-wrap justify-center gap-3 mt-4">
          <Button asChild size="lg">
            <Link href="/work">See my work</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href={site.resume} target="_blank" rel="noopener noreferrer">
              View resume
            </a>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/contact">Contact me</Link>
          </Button>
        </div>
      </div>

      <section className="w-full mt-20">
        <h2 className="w-full border-y border-neutral-800 dark:border-neutral-700 py-6 text-center font-bold uppercase text-3xl sm:text-4xl">
          Selected work
        </h2>
        <div className="grid grid-cols-1 w-full md:grid-cols-2 xl:grid-cols-3 bg-white dark:bg-black">
          {featured.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>
    </div>
  );
}
