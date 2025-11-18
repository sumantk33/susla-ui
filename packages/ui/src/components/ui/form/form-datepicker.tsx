import { useFieldContext } from "@/hooks";
import { FormBase, type FormControlProps } from "./form-base";
import { DatePicker } from "../date-picker";

export function FormDatePicker({ ...props }: FormControlProps) {
  const field = useFieldContext<Date | undefined>();
  const isInvalid = field.state.meta.isTouched && !field.state.meta.isValid;

  return (
    <FormBase {...props}>
      <DatePicker
        aria-invalid={isInvalid}
        id="dob"
        date={field.state.value}
        onChange={(date: Date | undefined) => field.handleChange(date)}
      />
    </FormBase>
  );
}
