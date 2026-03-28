import { useFieldContext } from "@/hooks";
import { FormBase, type FormControlProps } from "./form-base";
import { ColorPicker } from "../color-picker";
import { useMemo, useState } from "react";
import { Popover, PopoverContent, PopoverTrigger } from "../popover";
import { Button } from "../button";
import { cn } from "@/lib";
import { InputGroup, InputGroupAddon, InputGroupInput } from "../input-group";

const stripHash = (hex: string) => hex.replace(/^#/, "");

const ColorPickerInput = ({
  value,
  onChange,
  className,
}: {
  value: string;
  onChange: (value: string) => void;
  className?: string;
}) => {
  return (
    <InputGroup>
      <InputGroupInput
        maxLength={6}
        onChange={(e) => onChange(`#${stripHash(e.target.value)}`)}
        value={stripHash(value)}
        className={className ?? ""}
      />
      <InputGroupAddon align="inline-start">#</InputGroupAddon>
    </InputGroup>
  );
};

export function FormColorPicker(props: FormControlProps) {
  const { className, ...rest } = props;
  const field = useFieldContext<string>();
  const [open, setOpen] = useState(false);
  const { disabled } = props;

  const value = useMemo(
    () => field.state.value ?? "#e37676",
    [field.state.value],
  );

  return (
    <FormBase {...rest}>
      <Popover onOpenChange={setOpen} open={open}>
        <PopoverTrigger asChild disabled={disabled}>
          <div className="flex items-center gap-2">
            <Button
              {...rest}
              type="button"
              className={cn("block", className ?? "")}
              name={field.name}
              onClick={() => {
                setOpen(true);
              }}
              style={{
                backgroundColor: value,
              }}
              variant="outline"
            />
            <ColorPickerInput value={value} onChange={field.handleChange} />
          </div>
        </PopoverTrigger>

        <PopoverContent className="w-full">
          <ColorPicker
            color={value}
            onChange={(color: string) => field.handleChange(color)}
          />
          <ColorPickerInput
            value={value}
            onChange={field.handleChange}
            className="mt-2"
          />
        </PopoverContent>
      </Popover>
    </FormBase>
  );
}
