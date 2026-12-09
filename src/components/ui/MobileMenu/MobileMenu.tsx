"use client";

import { useState } from "react";
import { ToggleMenuButton } from "./ToggleMenuButton";

export function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <ToggleMenuButton className={isOpen ? "z-2" : ""} isOpen={isOpen} setIsOpen={setIsOpen} />
      {isOpen && (
        <div className="bg-background fixed top-0 left-0 right-0 bottom-0 z-1">
          {/* TODO: Add links */}
        </div>
      )}
    </>
  );
}