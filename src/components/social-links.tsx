import { Github, Linkedin, Mail, Twitter } from "lucide-react";
import { site } from "@/src/data/site";

const socialIconStyle =
  "p-1.5 h-8 w-8 bg-black dark:bg-white dark:text-black rounded-full hover:rotate-6 hover:scale-125 text-white";

const links = [
  { label: "LinkedIn", href: site.linkedin, Icon: Linkedin },
  { label: "GitHub", href: site.github, Icon: Github },
  { label: "Twitter", href: site.twitter, Icon: Twitter },
  { label: "Email", href: `mailto:${site.email}`, Icon: Mail },
];

export default function SocialLinks() {
  return (
    <div className="flex items-center gap-x-3">
      {links.map(({ label, href, Icon }) => (
        <a
          key={label}
          href={href}
          aria-label={label}
          rel="noopener noreferrer"
          target={href.startsWith("mailto:") ? undefined : "_blank"}
        >
          <Icon className={socialIconStyle} />
        </a>
      ))}
    </div>
  );
}
