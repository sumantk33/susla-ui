import { InputGroup, InputGroupAddon, InputGroupInput } from "../input-group";
import { FormBase, type FormControlProps } from "./form-base";
import { useFieldContext } from "@/hooks/use-form";

export function FormGroupInput(props: FormControlProps) {
  const { placeholder, inputAddon, inputAdornment, ...rest } = props;
  const field = useFieldContext<string>();
  const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;

  return (
    <FormBase {...rest}>
      <InputGroup>
        <InputGroupInput
          id={field.name}
          name={field.name}
          value={field.state.value}
          onBlur={field.handleBlur}
          onChange={(e) => field.handleChange(e.target.value)}
          aria-invalid={isInvalid}
          placeholder={placeholder ?? ""}
        />
        <InputGroupAddon align={inputAdornment}>{inputAddon}</InputGroupAddon>
      </InputGroup>
    </FormBase>
  );
}
