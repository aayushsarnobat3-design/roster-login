"use client";

import {
  createContext,
  useContext,
  useState,
  ReactNode,
} from "react";

interface DashboardContextType {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

const DashboardContext =
  createContext<DashboardContextType | undefined>(
    undefined
  );

export function DashboardProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [searchQuery, setSearchQuery] =
    useState("");

  return (
    <DashboardContext.Provider
      value={{
        searchQuery,
        setSearchQuery,
      }}
    >
      {children}
    </DashboardContext.Provider>
  );
}

export function useDashboard() {
  const context =
    useContext(DashboardContext);

  if (!context) {
    throw new Error(
      "useDashboard must be used inside DashboardProvider."
    );
  }

  return context;
}