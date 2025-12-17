import { createFormHook, createFormHookContexts } from "@tanstack/react-form";
import { FormInput } from "@/components/ui/form/form-input";
import { FormTextarea } from "@/components/ui/form/form-textarea";
import { FormSelect } from "@/components/ui/form/form-select";
import { FormDatePicker } from "@/components/ui/form/form-datepicker";
import { FormGroupInput } from "@/components/ui/form/form-group-input";
import { FormError } from "@/components/ui/form/form-error";
// import { FormCheckbox } from "./FormCheckbox"

const { fieldContext, formContext, useFieldContext, useFormContext } =
  createFormHookContexts();

const { useAppForm } = createFormHook({
  fieldComponents: {
    Input: FormInput,
    Textarea: FormTextarea,
    Select: FormSelect,
    DatePicker: FormDatePicker,
    GroupInput: FormGroupInput,
    Error: FormError,
    // Checkbox: FormCheckbox,
  },
  formComponents: {},
  fieldContext,
  formContext,
});

export { useAppForm, useFieldContext, useFormContext };
