import PageTitle from "@/src/components/page-title";
import SocialLinks from "@/src/components/social-links";
import { site } from "@/src/data/site";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Parth Chawande about full-stack, frontend or AI engineering roles.",
};

export default function ContactPage() {
  return (
    <div className="flex min-h-screen    w-full items-center  flex-col border">
      <PageTitle title="Contact" />
      <p className="mt-10 px-6 max-w-screen-sm text-center sm:text-lg lg:text-xl font-light">
        I&apos;m open to full-stack, frontend and AI engineering roles, remote or
        in Mumbai. Email is the best way to reach me.
      </p>
      <a
        href={`mailto:${site.email}`}
        className="border mt-8 px-4 py-2 sm:text-lg hover:underline underline-offset-2"
      >
        {site.email}
      </a>
      <div className="my-10">
        <SocialLinks />
      </div>
    </div>
  );
}
