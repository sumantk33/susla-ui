import { useFieldContext } from "@/hooks/use-form";
import { If } from "../If";
import { FieldError } from "../field";

export function FormError() {
  const field = useFieldContext<string>();
  const error = field.state.value;

  return (
    <If test={!!error}>
      <FieldError className="mx-auto">{error}</FieldError>
    </If>
  );
}
