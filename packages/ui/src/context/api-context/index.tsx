import { COOKIE_KEYS } from "@/constants";
import { createContext, type ReactNode } from "react";

interface ApiContextProps {
  redirectPath: string;
  tokenKey: string;
}

interface ApiContextPropsType extends ApiContextProps {
  children: ReactNode;
}

const APIContext = createContext<ApiContextProps>({
  redirectPath: "/login",
  tokenKey: COOKIE_KEYS.TOKEN,
});

function APIProvider({
  redirectPath,
  tokenKey,
  children,
}: ApiContextPropsType) {
  return <APIContext value={{ redirectPath, tokenKey }}>{children}</APIContext>;
}

export { APIProvider, APIContext };
