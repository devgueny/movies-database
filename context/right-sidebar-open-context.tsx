"use client";

import { createContext, useContext, useState, ReactNode } from "react";

interface RightSidebarOpenContextType {
  rightSidebarOpen: boolean;
  setRightSidebarOpen: (open: boolean) => void;
  content: React.ReactNode;
  setContent: (content: React.ReactNode) => void;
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
  const [content, setContent] = useState<React.ReactNode>(null);

  return (
    <RightSidebarOpenContext.Provider
      value={{ rightSidebarOpen, setRightSidebarOpen, content, setContent }}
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
