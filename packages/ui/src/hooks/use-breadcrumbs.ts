import { BreadCrumbContext } from "../context/breadcrumb-context";
import { useContext } from "react";

const useBreadCrumbs = () => {
  const breadCrumbContext = useContext(BreadCrumbContext);

  if (breadCrumbContext === undefined) {
    throw new Error(
      "useBreadCrumbs must be used within an breadCrumbContextProvider"
    );
  }

  return breadCrumbContext;
};

export { useBreadCrumbs };
