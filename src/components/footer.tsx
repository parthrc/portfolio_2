import { Github, Twitter, TwitterIcon, XIcon, YoutubeIcon } from "lucide-react";
import Link from "next/link";

const socialIconStyle =
  "p-1 h-8 w-8 bg-black dark:bg-white dark:text-black rounded-full hover:rotate-6 hover:scale-125  text-white";
const navLinksStyle =
  "uppercase px-2 py-1 hover:underline hover:underline-offset-2";

export default function Footer() {
  return (
    <div className="flex items-center w-full  justify-evenly text-xl dark:text-white text-black p-6 border-y border-neutral-700">
      {/* Footer nav */}
      <div className=" w-full font-light">
        <div className="grow flex items-center justify-start  text-xs   h-full md:gap-x-2 lg:gap-x-4">
          <Link className={navLinksStyle} href="/about">
            about
          </Link>
          <Link className={navLinksStyle} href="/work">
            work
          </Link>
          <Link className={navLinksStyle} href="/blog">
            blog
          </Link>
          <Link className={navLinksStyle} href="/contact">
            contact
          </Link>
        </div>
      </div>
      {/* Socials */}
      <div className="w-fit justify-end items-center  flex gap-x-3">
        <Link
          href="https://twitter.com/parthrc00"
          rel="noopener noreferrer"
          target="_blank"
        >
          <Twitter role="button" className={socialIconStyle} />
        </Link>
        <Link
          href="https://github.com/parthrc"
          rel="noopener noreferrer"
          target="_blank"
        >
          <Github role="button" className={socialIconStyle} />
        </Link>
        <Link
          href="https://www.youtube.com/@Parthrc"
          rel="noopener noreferrer"
          target="_blank"
        >
          <YoutubeIcon role="button" className={socialIconStyle} />
        </Link>
      </div>
    </div>
  );
}
