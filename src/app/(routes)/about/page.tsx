import PageTitle from "@/src/components/page-title";
import { site } from "@/src/data/site";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description:
    "Parth Chawande is a full-stack developer from Mumbai with 4+ years of professional experience.",
};

const linkStyle =
  "underline decoration-black dark:decoration-white decoration-[1px] underline-offset-2";

export default function AboutPage() {
  return (
    <div className="flex min-h-screen   w-full items-center  flex-col border">
      <PageTitle title="about me" />
      <div className="flex flex-col gap-y-6 px-8 sm:px-[5rem] py-8 max-w-screen-md sm:text-lg lg:text-xl font-light ">
        <p>
          I&apos;m a full-stack developer from Mumbai with 4+ years of
          professional experience.
        </p>
        <p>
          At Jaarvis Technologies, I led a three-person team that built a
          training content platform and took it to market in 12 months. I spoke
          with the client every day, planned the work, reviewed code and built
          features myself. I also built an AI platform that replaced manual
          paperwork for lawyers.
        </p>
        <p>
          Before that, I spent over two years at Smart Software Services, where
          I took client projects from start to finish and maintained the servers
          they ran on.
        </p>
        <p>
          I work mostly with React, Next.js, Node.js, Python and Django. I enjoy
          projects where I can talk to the people using the software and see it
          make their work easier. You can see some of them{" "}
          <Link href="/work" className={linkStyle}>
            on my work page
          </Link>
          .
        </p>
        <p>
          I got my first computer in 6th grade to play GTA Vice City, tried to
          learn how to make games, and never stopped coding. Outside work, I
          like rap music, cricket and video games.
        </p>
        <p>
          I&apos;m looking for a full-stack, frontend or AI engineering role,
          remote or in Mumbai. You can{" "}
          <a
            href={site.resume}
            target="_blank"
            rel="noopener noreferrer"
            className={linkStyle}
          >
            view my resume
          </a>{" "}
          or{" "}
          <Link href="/contact" className={linkStyle}>
            get in touch
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
