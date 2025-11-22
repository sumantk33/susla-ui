import { COOKIE_KEYS } from "@/constants";
import { createContext, type ReactNode } from "react";

interface ApiContext {
  redirectPath: string;
  tokenKey: string;
}

interface ApiContextPropsType extends ApiContext {
  children: ReactNode;
}

const APIContext = createContext<ApiContext>({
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
