import { Mail } from "lucide-react";
import { profile } from "@/data/profile";
import { GithubIcon, LinkedinIcon } from "./icons";

const items = [
  { key: "github", label: "GitHub", href: profile.links.github, Icon: GithubIcon },
  { key: "linkedin", label: "LinkedIn", href: profile.links.linkedin, Icon: LinkedinIcon },
  { key: "email", label: "E-mail", href: profile.links.email ? `mailto:${profile.links.email}` : undefined, Icon: Mail },
];

export function SocialLinks() {
  return (
    <ul className="flex items-center gap-5">
      {items.map(({ key, label, href, Icon }) => (
        <li key={key}>
          {href ? (
            <a href={href} target={key === "email" ? undefined : "_blank"} rel="noreferrer" aria-label={label}
              className="text-muted-foreground transition-colors duration-200 hover:text-foreground">
              <Icon className="size-5" />
            </a>
          ) : (
            <span aria-label={`${label} (em breve)`} title={`${label} — link ainda não configurado`} className="text-subtle/60">
              <Icon className="size-5" />
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}
