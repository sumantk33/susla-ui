import { COOKIE_KEYS } from "@/constants";
import { createContext, type ReactNode } from "react";

interface ApiContextProps {
  redirectPath: string;
  tokenKey: string;
  baseURL?: string;
}

interface ApiContextPropsType extends ApiContextProps {
  children: ReactNode;
}

const APIContext = createContext<ApiContextProps>({
  redirectPath: "/login",
  tokenKey: COOKIE_KEYS.TOKEN,
  baseURL: "",
});

function APIProvider({
  redirectPath,
  tokenKey,
  baseURL,
  children,
}: ApiContextPropsType) {
  return (
    <APIContext value={{ redirectPath, tokenKey, baseURL }}>
      {children}
    </APIContext>
  );
}

export { APIProvider, APIContext };
