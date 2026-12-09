"use client";

import { LeftCollapse, LeftExpand } from "@/components/icons";
import { Dispatch, SetStateAction } from "react";

interface Props {
  className?: string;
  isCollapsed: boolean;
  setIsCollapsed: Dispatch<SetStateAction<boolean>>;
}

export function ToggleSidebarButton({ className = "", isCollapsed, setIsCollapsed }: Props) {
  const ariaLabel = isCollapsed ? "Expand sidebar" : "Collapse sidebar";

  const handleCollapse = () => setIsCollapsed(true);
  const handleExpand = () => setIsCollapsed(false);

  return (
    <button
      aria-label={ariaLabel}
      className={`text-gray w-6 h-6 flex justify-center items-center hover:text-gray-light hover:cursor-pointer ${className}`}
      onClick={isCollapsed ? handleExpand : handleCollapse}
    >
      {isCollapsed ? <LeftExpand /> : <LeftCollapse />}
    </button>
  );
}
