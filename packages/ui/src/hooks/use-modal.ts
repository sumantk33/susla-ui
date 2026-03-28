import { useContext } from "react";
import { ModalContext } from "@/context/modal-context";

function useModal() {
  const ctx = useContext(ModalContext);
  if (ctx == null) {
    throw new Error("useModal must be used within a ModalProvider");
  }
  return ctx;
}

export { useModal };
