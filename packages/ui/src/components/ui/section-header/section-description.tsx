import type { ReactNode } from "react";
import { Typography } from "../typography";
import { cn } from "@/lib";

const SectionDescription = ({ children }: { children: ReactNode }) => {
  return (
    <Typography.muted className={cn("leading-normal font-normal")}>
      {children}
    </Typography.muted>
  );
};

export { SectionDescription };
