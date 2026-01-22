import { type ReactNode } from "react";
import { Select, SelectContent, SelectTrigger, SelectValue } from "../select";
import { useFieldContext } from "@/hooks";
import { FormBase, type FormControlProps } from "./form-base";
import { cn } from "@/lib";

export function FormSelect({
  children,
  className,
  disabled,
  ...props
}: FormControlProps & { children: ReactNode; className?: string }) {
  const field = useFieldContext<string>();
  const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;

  return (
    <FormBase {...props}>
      <Select
        onValueChange={(e: string) => field.handleChange(e)}
        value={field.state.value}
      >
        <SelectTrigger
          aria-invalid={isInvalid}
          id={field.name}
          onBlur={field.handleBlur}
          className={cn(className)}
          disabled={disabled}
        >
          <SelectValue />
        </SelectTrigger>
        <SelectContent>{children}</SelectContent>
      </Select>
    </FormBase>
  );
}
