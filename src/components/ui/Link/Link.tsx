import NextLink from "next/link";
import { ComponentProps } from "react";

export function Link({className = "", ...props }: ComponentProps<typeof NextLink>) {

  return (
    <NextLink
      className={`${className}`}
      {...props}
    />
  );
}