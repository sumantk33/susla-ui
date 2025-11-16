import { createContext, useCallback, useState, type ReactNode } from "react";

interface BreadCrumbsCtxProps {
  children: ReactNode;
}

export interface Crumb {
  text: string;
  url: string;
}
export interface BreadCrumbsCtxType {
  crumbs: Crumb[] | null;
  updateCrumbs: (_crumbs: Crumb[]) => void;
}

const BreadCrumbContext = createContext<BreadCrumbsCtxType>({
  crumbs: null,
  updateCrumbs: () => {},
});

function BreadCrumbProvider(props: BreadCrumbsCtxProps) {
  const [crumbs, setCrumbs] = useState<Crumb[] | null>(null);

  const updateCrumbs = useCallback((_crumbs: Crumb[]) => {
    console.log("updating", _crumbs);
    setCrumbs(_crumbs);
  }, []);

  return (
    <BreadCrumbContext value={{ crumbs, updateCrumbs }}>
      {props.children}
    </BreadCrumbContext>
  );
}

export { BreadCrumbProvider, BreadCrumbContext };
