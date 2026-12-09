"use client";

import { useState } from "react";
import { Topbar } from "@/components/ui";
import { ToggleSidebarButton } from "./ToggleSidebarButton";

export function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const toggleBtn = <ToggleSidebarButton className={`hidden md:block ${isCollapsed ? "mx-3 mt-5" : ""}`} isCollapsed={isCollapsed} setIsCollapsed={setIsCollapsed} />

  if(isCollapsed) return toggleBtn;

  return (
    <aside className="hidden border-r border-r-border-color md:block md:w-full md:h-screen md:max-w-65">
      <Topbar className="hidden md:block" rightComponent={toggleBtn} />
      {/* TODO: Add sidebar links */}
    </aside>
  );
}