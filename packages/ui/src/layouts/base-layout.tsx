import { TooltipProvider } from "@/components";
import { Toaster } from "@/components/ui/sonner";
import { ErrorBoundary } from "@/HOC";
import { Outlet } from "react-router-dom";

export const BaseLayout = () => {
  return (
    <ErrorBoundary>
      <TooltipProvider delayDuration={0}>
        <main className="h-screen">
          <Outlet />
        </main>
        <Toaster position="bottom-right" richColors />
      </TooltipProvider>
    </ErrorBoundary>
  );
};
