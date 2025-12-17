import { cn } from "@/lib/utils";
import React from "react";

interface TypograpyProps {
  className?: string;
  children: React.ReactNode;
}

function TypographyH1(props: TypograpyProps) {
  const { children, className } = props;
  return (
    <h1
      className={cn(
        "scroll-m-20 text-4xl font-extrabold tracking-tight text-balance",
        className
      )}
    >
      {children}
    </h1>
  );
}

function TypographyH2(props: TypograpyProps) {
  const { children, className } = props;
  return (
    <h2
      className={cn(
        "scroll-m-20 pb-2 text-3xl font-semibold tracking-tight first:mt-0",
        className
      )}
    >
      {children}
    </h2>
  );
}

function TypographyH3(props: TypograpyProps) {
  const { className, children } = props;
  return (
    <h3
      className={cn(
        "scroll-m-20 text-2xl font-semibold tracking-tight",
        className
      )}
    >
      {children}
    </h3>
  );
}

function TypographyH4(props: TypograpyProps) {
  const { className, children } = props;
  return (
    <h4
      className={cn(
        "scroll-m-20 text-xl font-semibold tracking-tight",
        className
      )}
    >
      {children}
    </h4>
  );
}

function TypographyP(props: TypograpyProps) {
  const { className, children } = props;
  return <p className={cn("leading-7", className)}>{children}</p>;
}

function TypographyBlockquote(props: TypograpyProps) {
  const { className, children } = props;
  return (
    <blockquote className={cn("mt-6 border-l-2 pl-6 italic", className)}>
      {children}
    </blockquote>
  );
}

function TypographyUL(props: TypograpyProps) {
  const { className, children } = props;
  return (
    <ul className={cn("my-6 ml-6 list-disc [&>li]:mt-2", className)}>
      {children}
    </ul>
  );
}

function TypographyLI(props: TypograpyProps) {
  const { className, children } = props;
  return <li className={cn("", className)}>{children}</li>;
}

function TypographyCode(props: TypograpyProps) {
  const { className, children } = props;
  return (
    <code
      className={cn(
        "bg-muted relative rounded px-[0.3rem] py-[0.2rem] font-mono text-sm font-semibold",
        className
      )}
    >
      {children}
    </code>
  );
}

function TypographyLead(props: TypograpyProps) {
  const { children, className } = props;
  return (
    <p className={cn("text-muted-foreground text-xl", className)}>{children}</p>
  );
}

function TypographyLarge(props: TypograpyProps) {
  const { className, children } = props;
  return (
    <div className={cn("text-lg font-semibold", className)}>{children}</div>
  );
}

function TypographySmall(props: TypograpyProps) {
  const { className, children } = props;
  return (
    <small className={cn("text-sm leading-none font-medium", className)}>
      {children}
    </small>
  );
}

function TypographyMuted(props: TypograpyProps) {
  const { className, children } = props;
  return (
    <p className={cn("text-muted-foreground text-sm", className)}>{children}</p>
  );
}

function TypographyError(props: TypograpyProps) {
  const { className, children } = props;
  return <p className={cn("text-red-500 text-sm", className)}>{children}</p>;
}

const Typography = {
  h1: TypographyH1,
  h2: TypographyH2,
  h3: TypographyH3,
  h4: TypographyH4,
  p: TypographyP,
  blockquote: TypographyBlockquote,
  ul: TypographyUL,
  li: TypographyLI,
  code: TypographyCode,
  lead: TypographyLead,
  large: TypographyLarge,
  small: TypographySmall,
  muted: TypographyMuted,
  error: TypographyError,
};

export { Typography };
