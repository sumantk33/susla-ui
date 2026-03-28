import { Badge } from "./badge";

const EventBadge = ({
  color,
  children,
}: {
  color: string;
  children: React.ReactNode;
}) => {
  return (
    <Badge
      variant="outline"
      style={{
        color: color,
        borderColor: color,
        backgroundColor: `color-mix(in srgb, ${color} 1%, transparent)`,
      }}
    >
      {children}
    </Badge>
  );
};

export { EventBadge };
