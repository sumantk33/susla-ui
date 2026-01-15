import { createContext, useContext } from "react";
import type { DragDropContextType } from "../contexts/dnd-context";

export const DragDropContext = createContext<DragDropContextType | undefined>(
  undefined
);

export function useDragDrop() {
  const context = useContext(DragDropContext);
  if (!context) {
    throw new Error("useDragDrop must be used within a DragDropProvider");
  }
  return context;
}
