import type { ReactNode } from "react";
import { Input } from "../input";
import { FormBase, type FormControlProps } from "./form-base";
import { useFieldContext } from "@/hooks/use-form";

function InputWrapper({
  endAdornment,
  children,
}: {
  endAdornment: ReactNode;
  children: ReactNode;
}) {
  if (!endAdornment) return children;

  return (
    <div className="flex gap-2">
      {children}
      {endAdornment}
    </div>
  );
}

export function FormInput(props: FormControlProps) {
  const { placeholder, endAdornment, type, ...rest } = props;
  const field = useFieldContext<string>();
  const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (type === "text") {
      field.handleChange(e.target.value.trim());
    } else if (type === "number") {
      // @ts-expect-error - valueAsNumber is a number
      field.handleChange(e.target.valueAsNumber);
    } else {
      field.handleChange(e.target.value);
    }
  };

  return (
    <FormBase {...rest}>
      <InputWrapper endAdornment={endAdornment}>
        <Input
          id={field.name}
          name={field.name}
          value={field.state.value}
          onBlur={field.handleBlur}
          onChange={handleChange}
          aria-invalid={isInvalid}
          placeholder={placeholder ?? ""}
          type={type ?? "text"}
        />
      </InputWrapper>
    </FormBase>
  );
}
