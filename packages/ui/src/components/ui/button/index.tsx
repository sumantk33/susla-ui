import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";
import { buttonVariants } from "./button-variants";
import { Spinner } from "../spinner";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: VariantProps<typeof buttonVariants>["variant"];
  size?: VariantProps<typeof buttonVariants>["size"];
}

interface LoadingButtonProps extends ButtonProps {
  variant?: VariantProps<typeof buttonVariants>["variant"];
  loading: boolean;
  children: React.ReactNode;
}

function Button({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
  }) {
  const Comp = asChild ? Slot : "button";

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

function LoadingButton(props: LoadingButtonProps) {
  console.log(props);
  const { loading, children, ...rest } = props;
  const disabled = loading || rest.disabled;

  return (
    <Button {...rest} disabled={disabled}>
      {loading && <Spinner />}
      {children}
    </Button>
  );
}

export { Button, LoadingButton };
