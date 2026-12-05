import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RM Command Centre",
  description: "Field productivity and customer commitment workspace"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
