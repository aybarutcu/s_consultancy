import type { ReactNode } from "react";
import "./globals.css";

// The <html> element lives in app/[lang]/layout.tsx so that `lang` is correct.
export default function RootLayout({ children }: { children: ReactNode }) {
  return children;
}
