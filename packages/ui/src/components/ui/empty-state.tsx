import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RotateCw } from "lucide-react";
import { cn } from "@/lib/utils";
import type { JSX } from "react";
import { AppLogo } from "@/assets";

/**
 * A reusable error state component that displays an error message
 * with an option to reload the page.
 *
 * @component
 * @param {Object} props - Component props
 * @param {string} [props.className=""] - Optional additional class names for styling
 * @returns {JSX.Element} The rendered ErrorState component
 */
const EmptyState = ({
  className = "h-screen",
  errorMessage = "Something went wrong!",
}: {
  className?: string;
  errorMessage?: string;
}): JSX.Element => {
  return (
    <Card
      role="alert"
      className={cn("flex-1 flex items-center justify-center p-6", className)}
    >
      <div className="flex flex-col items-center gap-6 text-center">
        {/* Error icon */}
        {/* <img src={ErrorIcon} alt="Error occurred" className="h-[15vh]" /> */}
        <AppLogo className="h-8 mb-5" />

        {/* Error message */}
        <div className="text-xl font-semibold text-slate-800">
          {errorMessage}
        </div>

        {/* Reload button */}
        <Button
          onClick={() => window.location.reload()}
          className="text-sm"
          aria-label="Reload the page"
        >
          <RotateCw className="mr-2 h-4 w-4" />
          Reload the page
        </Button>
      </div>
    </Card>
  );
};

export default EmptyState;
