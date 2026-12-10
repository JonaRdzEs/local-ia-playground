"use client";

import { usePathname } from "next/navigation";
import { Link } from "@/components/ui";
import { SidebarLink as ISidebarLink } from "@/types";

export function SidebarLink({ name, path, icon }: ISidebarLink) {
  const pathname = usePathname();

  const isActive = pathname === path;

  return (
    <Link
      href={path}
      className={`text-gray flex justify-start items-center gap-2 p-4 rounded-md hover:bg-elevated-surface ${isActive ? "bg-elevated-surface hover:bg-surface text-gray-light border-l-2 border-primary" : ""}`}
    >
      {icon && (
        <span className={`${isActive ? "text-primary" : ""}`}>{icon}</span>
      )}
      {name}
    </Link>
  );
}
