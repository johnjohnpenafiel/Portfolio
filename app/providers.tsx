"use client";

import { useLayoutEffect } from "react";
import { usePathname } from "next/navigation";
import { ThemeProvider } from "next-themes";

function ScrollReset() {
  const pathname = usePathname();

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      <ScrollReset />
      {children}
    </ThemeProvider>
  );
}
