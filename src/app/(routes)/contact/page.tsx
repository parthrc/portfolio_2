import PageTitle from "@/src/components/page-title";
import { Github, Twitter, YoutubeIcon } from "lucide-react";
import Link from "next/link";
import ContactForm from "./_components/contact-form";

const socialIconStyle =
  "p-1 h-8 w-8 bg-black dark:bg-white dark:text-black rounded-full hover:rotate-6 hover:scale-125  text-white";

export default function ContactPage() {
  return (
    <div className="flex min-h-screen    w-full items-center  flex-col border">
      <PageTitle title="Contact" />
      <div className="border mt-10 px-2 py-1">
        <span>parthrc00[@]gmail.com</span>
      </div>
      <div className="border mt-10 p-5 w-[20rem]">
        <ContactForm />
      </div>
      {/* Socials */}
      <div className="w-fit justify-end items-center  flex gap-x-3 my-10">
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
