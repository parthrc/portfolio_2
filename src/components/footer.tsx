import Link from "next/link";
import SocialLinks from "./social-links";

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
          <Link className={navLinksStyle} href="/contact">
            contact
          </Link>
        </div>
      </div>
      <SocialLinks />
    </div>
  );
}
