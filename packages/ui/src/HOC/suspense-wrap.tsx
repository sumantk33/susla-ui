import LogoLoader from "@/components/loader";
import React, { Suspense, type ReactNode } from "react";

/**
 * A full-page loading overlay displayed while waiting for a lazy-loaded component.
 *
 * @returns {ReactNode} A loading screen with a translucent background and logo loader.
 */
export const SuspenseLoader = (): ReactNode => {
  return (
    <div className="h-full w-full bg-black/50 fixed z-999">
      <LogoLoader />
    </div>
  );
};

/**
 * Wraps a lazy-loaded component in React Suspense.
 *
 * @param {React.LazyExoticComponent<React.FC>} Component - The lazy-loaded component.
 * @param {boolean} [fullPageLoader=false] - Whether to show a full-page loading indicator.
 * @returns {ReactNode} The wrapped component with a fallback loader.
 */
export const SuspenseWrap = (
  Component: React.LazyExoticComponent<React.FC>,
  fullPageLoader: boolean = false
): ReactNode => {
  return (
    <Suspense fallback={fullPageLoader ? <SuspenseLoader /> : <></>}>
      <Component />
    </Suspense>
  );
};
