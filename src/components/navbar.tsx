import Link from "next/link";
import { ModeToggle } from "./theme-toggle";


const navLinksStyle =
  "uppercase px-2 py-1 hover:underline hover:underline-offset-2 decoration-2";

export default function Navbar() {
  return (
    <div
      className=" z-[99999] fixed w-full top-0 bg-white dark:bg-black border-neutral-800 dark:border-neutral-700 border-b 
    flex items-center justify-between h-[4rem]"
    >
      {/* Logo */}
      <Link
        className="text-4xl font-bold   text-white dark:text-black flex items-center px-5 bg-black dark:bg-white  h-full font-oswald"
        href="/"
      >
        P
      </Link>
      {/* Navigation */}
      <div className="grow flex items-center justify-center r text-sm font-semibold  h-full md:gap-x-2 lg:gap-x-4">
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
      {/* Theme toggle */}
      <div className="px-3 py-1  h-full flex items-center justify-center">
        <ModeToggle />
      </div>
    </div>
  );
}
