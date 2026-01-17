import { Textarea } from "../textarea";
import { FormBase, type FormControlProps } from "./form-base";
import { useFieldContext } from "@/hooks/use-form";

export function FormTextarea(props: FormControlProps) {
  const { disabled = false, ...rest } = props;
  const field = useFieldContext<string>();
  const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;

  return (
    <FormBase {...rest}>
      <Textarea
        id={field.name}
        name={field.name}
        value={field.state.value}
        onBlur={field.handleBlur}
        onChange={(e) => field.handleChange(e.target.value)}
        aria-invalid={isInvalid}
        disabled={disabled}
      />
    </FormBase>
  );
}
