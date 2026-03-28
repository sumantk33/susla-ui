import { type ReactNode } from "react";
import { useFieldContext } from "@/hooks/use-form";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldLabel,
} from "../field";
import { Tooltip, TooltipContent, TooltipTrigger } from "../tooltip";
import { Info } from "lucide-react";

export type FormControlProps = {
  label: string;
  description?: string;
  isRequired?: boolean;
  tooltip?: string;
  placeholder?: string;
  inputAddon?: ReactNode;
  endAdornment?: ReactNode;
  labelClassName?: string;
  inputAdornment?: "inline-start" | "inline-end" | "block-start" | "block-end";
  type?: React.ComponentProps<"input">["type"];
  disabled?: boolean;
  error?: string;
  className?: string;
};

type FormBaseProps = FormControlProps & {
  children: ReactNode;
  horizontal?: boolean;
  controlFirst?: boolean;
};

interface LabelWrapperProps {
  children: ReactNode;
  tooltip?: string;
}

function LabelWrapper({ children, tooltip }: LabelWrapperProps) {
  if (!tooltip) {
    return children;
  }
  return (
    <div className="flex gap-2">
      {children}
      <Tooltip>
        <TooltipTrigger>
          <Info className="h-3 w-3" />
        </TooltipTrigger>
        <TooltipContent>{tooltip}</TooltipContent>
      </Tooltip>
    </div>
  );
}

export function FormBase({
  children,
  label,
  description,
  controlFirst,
  horizontal,
  isRequired = false,
  labelClassName = "",
  tooltip = "",
  error = "",
}: FormBaseProps) {
  const field = useFieldContext();
  const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;
  const labelElement = (
    <LabelWrapper tooltip={tooltip}>
      <FieldLabel
        className={labelClassName}
        isRequired={isRequired}
        htmlFor={field.name}
      >
        {label}
      </FieldLabel>
    </LabelWrapper>
  );
  const errorElem = error ? (
    <FieldError>{error}</FieldError>
  ) : (
    isInvalid && <FieldError errors={field.state.meta.errors} />
  );

  return (
    <Field
      data-invalid={isInvalid}
      orientation={horizontal ? "horizontal" : undefined}
    >
      {controlFirst ? (
        <>
          {children}
          <FieldContent>
            {labelElement}
            {errorElem}
          </FieldContent>
        </>
      ) : (
        <>
          <FieldContent className="flex-0">{labelElement}</FieldContent>
          {children}
          {description && <FieldDescription>{description}</FieldDescription>}
          {errorElem}
        </>
      )}
    </Field>
  );
}
