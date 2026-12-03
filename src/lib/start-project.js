import { createContext, useContext } from "react";

export const StartProjectContext = createContext({
  openModal: () => {},
  closeModal: () => {},
});

export function useStartProject() {
  return useContext(StartProjectContext);
}
