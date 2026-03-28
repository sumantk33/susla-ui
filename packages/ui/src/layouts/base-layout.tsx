import { TooltipProvider } from "@/components";
import { Toaster } from "@/components/ui/sonner";
import { ModalProvider } from "@/context/modal-context";
import { ErrorBoundary } from "@/HOC";
import { Outlet } from "react-router-dom";

export const BaseLayout = () => {
  return (
    <ErrorBoundary>
      <TooltipProvider delayDuration={0}>
        <ModalProvider>
          <main className="h-screen">
            <Outlet />
          </main>
          <Toaster position="bottom-right" richColors />
        </ModalProvider>
      </TooltipProvider>
    </ErrorBoundary>
  );
};
