import PageTitle from "@/src/components/page-title";
import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="flex min-h-screen   w-full items-center  flex-col border">
      <PageTitle title="about me" />
      <div className=" px-8 sm:px-[5rem] py-8 max-w-screen-sm sm:text-lg lg:text-xl font-light ">
        <p>
          Hey! I&apos;m Parth Chawande from Mumbai, India. I got my first
          computer in 6th grade for playing GTA Vice City and have been hooked
          to computers ever since.
          <br />
          <br />
          I decided I wanted to make games and in that quest I started to learn
          coding. I started with HTML & CSS like most people and was instantly
          in love.
          <br />
          <br />
          Seeing few lines of code transform into a website was very satisfying
          and empowering. I completed my Bachelor of Science in Information
          Technology & have been freelancing since, I also currently have 2+
          years of experience working as a remote Fullstack Developer.
          <br />
          <br />
          Currently my tech stack includes MERN and also Python. I also love
          TailwindCSS. I aspire to build robust applications capable of
          providing great value to millions of users.
          <br />
          <br />
          Over the years I have built a wide range of projects which you can see{" "}
          <Link
            href="/work"
            className="underline decoration-black dark:decoration-white decoration-[1px] underline-offset-2"
          >
            here.
          </Link>
          <br />
          <br />I also write about stuff I find interesting{" "}
          <Link
            href="/blog"
            className="underline decoration-black dark:decoration-white decoration-[1px] underline-offset-2"
          >
            here.
          </Link>
          <br />
          <br />
          I&apos;m a fan of rap music, playing cricket, and video games.
          <br />
          <br />
          You can contact me{" "}
          <Link
            href="/contact"
            className="underline decoration-black dark:decoration-white decoration-[1px] underline-offset-2"
          >
            here.
          </Link>
        </p>
      </div>
    </div>
  );
}
