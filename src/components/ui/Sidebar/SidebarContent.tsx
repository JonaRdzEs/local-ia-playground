import { SidebarLink as ISidebarLink } from "@/types";
import { SidebarLink } from "./SidebarLink";

interface Props {
  className?: string;
  links: ISidebarLink[];
}

export function SidebarContent({ className = "", links }: Props) {
  return (
    <ul className={className}>
      {links.map((link) => (
        <li key={`${link.name}-${link.path}`} className="px-2 my-2">
          <SidebarLink {...link} />
        </li>
      ))}
    </ul>
  );
}
