import { HexColorPicker } from "react-colorful";

interface ColorPickerProps {
  color?: string;
  onChange: (color: string) => void;
}

const ColorPicker = ({ color = "#e37676", onChange }: ColorPickerProps) => {
  return <HexColorPicker color={color} onChange={onChange} />;
};

export { ColorPicker };
