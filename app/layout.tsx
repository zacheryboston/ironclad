import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ironclad Protective Services | Nashville, TN",
  description: "Proactive security solutions for the people, places, and moments that matter.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
