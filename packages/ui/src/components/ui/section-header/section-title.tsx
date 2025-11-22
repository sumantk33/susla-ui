import { type ReactNode } from "react";
import { Typography } from "../typography";

const SectionTitle = ({ children }: { children: ReactNode }) => {
  return <Typography.h3>{children}</Typography.h3>;
};

export { SectionTitle };
