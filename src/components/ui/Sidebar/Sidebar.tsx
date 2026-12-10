"use client";

import { useState } from "react";
import { Topbar } from "@/components/ui";
import { ToggleSidebarButton } from "./ToggleSidebarButton";
import { SidebarLink } from "@/types";
import { SidebarContent } from "./SidebarContent";

interface Props {
  links: SidebarLink[];
}

export function Sidebar({ links }: Props) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const toggleBtn = <ToggleSidebarButton className={`hidden md:block ${isCollapsed ? "mx-3 mt-5" : ""}`} isCollapsed={isCollapsed} setIsCollapsed={setIsCollapsed} />

  if(isCollapsed) return toggleBtn;

  return (
    <aside className="hidden border-r border-r-border-color md:block md:w-full md:h-screen md:max-w-65">
      <Topbar className="hidden md:block" rightComponent={toggleBtn} />
      <SidebarContent className="mt-10" links={links}/>
    </aside>
  );
}