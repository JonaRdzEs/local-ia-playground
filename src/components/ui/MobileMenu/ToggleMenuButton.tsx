"use client";

import { Dispatch, SetStateAction } from "react";
import { ThreeDots, XIcon  } from "@/components/icons";

interface Props {
  className?: string;
  isOpen: boolean;
  setIsOpen: Dispatch<SetStateAction<boolean>>;
}

export function ToggleMenuButton({ className = "", isOpen, setIsOpen }: Props) {
  const ariaLabel = isOpen ? "Close sidebar" : "Open sidebar";

  const handleOpen = () => setIsOpen(true);
  const handleClose = () => setIsOpen(false);
  
  return (
    <button
      aria-label={ariaLabel}
      className={`w-8 h-8 flex justify-center items-center text-gray hover:text-gray-light hover:cursor-pointer ${className}`}
      onClick={isOpen ? handleClose : handleOpen}
    >
      {isOpen ? <XIcon /> : <ThreeDots />}
    </button>
  );
}
