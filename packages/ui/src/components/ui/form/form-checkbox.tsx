import { useFieldContext } from "@/hooks";
import { FormBase, type FormControlProps } from "./form-base";
import { Checkbox } from "../checkbox";

export function FormCheckbox(props: FormControlProps) {
  const field = useFieldContext<boolean>();
  const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;

  return (
    <FormBase {...props}>
      <Checkbox
        aria-invalid={isInvalid}
        checked={field.state.value === true}
        disabled={props.disabled}
        id={field.name}
        name={field.name}
        onBlur={field.handleBlur}
        onCheckedChange={(checked) => field.handleChange(checked === true)}
      />
    </FormBase>
  );
}
