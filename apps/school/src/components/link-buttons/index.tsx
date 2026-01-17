import { Button } from "@core/ui";
import { Link } from "react-router-dom";

interface LinkButtonsProps {
  to: string;
  icon: React.ReactNode;
  label: string;
  className?: string;
}

const LinkButton = (props: LinkButtonsProps) => {
  return (
    <Button variant="link" asChild className={props.className}>
      <Link to={props.to}>
        {props.icon}
        {props.label}
      </Link>
    </Button>
  );
};

export default LinkButton;
