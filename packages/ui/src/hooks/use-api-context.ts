import { useContext } from "react";
import { APIContext } from "@/context/api-context";

const useAPIContext = () => {
  const apiContext = useContext(APIContext);

  if (apiContext === undefined) {
    throw new Error("useAPIContext must be used within an apiContextProvider");
  }

  return apiContext;
};

export { useAPIContext };
