"use client";

import { createContext, useContext, useState, ReactNode } from "react";

interface RightSidebarOpenContextType {
  rightSidebarOpen: boolean;
  setRightSidebarOpen: (open: boolean) => void;
}

const RightSidebarOpenContext = createContext<
  RightSidebarOpenContextType | undefined
>(undefined);

export function RightSidebarOpenProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [rightSidebarOpen, setRightSidebarOpen] = useState(false);

  return (
    <RightSidebarOpenContext.Provider
      value={{ rightSidebarOpen, setRightSidebarOpen }}
    >
      {children}
    </RightSidebarOpenContext.Provider>
  );
}

export function useRightSidebarOpen() {
  const context = useContext(RightSidebarOpenContext);
  if (!context) {
    throw new Error(
      "rightSidebarOpen must be used within a RightSidebarOpenProvider",
    );
  }
  return context;
}
