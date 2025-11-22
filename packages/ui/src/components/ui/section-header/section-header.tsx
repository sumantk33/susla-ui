import { cn } from "@/lib";
import type { ReactNode } from "react";

const SectionHeader = ({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) => {
  return (
    <section className={cn("flex flex-col gap-2", className)}>
      {children}
    </section>
  );
};

export { SectionHeader };
