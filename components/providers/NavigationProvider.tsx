"use client";

import { createContext, useContext, useMemo } from "react";
import { sectionIds } from "@/data/navigation";
import { useActiveSection } from "@/hooks/useActiveSection";

type NavigationContextValue = {
  active: string;
  setActive: (id: string) => void;
};

const NavigationContext = createContext<NavigationContextValue | null>(null);

export function NavigationProvider({ children }: { children: React.ReactNode }) {
  const [active, setActive] = useActiveSection(sectionIds);
  const value = useMemo(() => ({ active, setActive }), [active, setActive]);

  return (
    <NavigationContext.Provider value={value}>
      {children}
    </NavigationContext.Provider>
  );
}

export function useNavigation() {
  const context = useContext(NavigationContext);
  if (!context) {
    throw new Error("useNavigation must be used within NavigationProvider");
  }
  return context;
}
