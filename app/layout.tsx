import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://ironclad.zacheryboston.workers.dev"),
  title: "Ironclad Protective Services | Nashville, TN",
  description: "Proactive security solutions for the people, places, and moments that matter.",
  openGraph: {
    type: "website",
    siteName: "Ironclad Protective Services",
    title: "Ironclad Protective Services | Nashville, TN",
    description: "Proactive security solutions for the people, places, and moments that matter.",
    images: [{ url: "/ironclad-logo.png", width: 368, height: 129, alt: "Ironclad Protective Services" }],
  },
  twitter: {
    card: "summary",
    title: "Ironclad Protective Services | Nashville, TN",
    description: "Proactive security solutions for the people, places, and moments that matter.",
    images: ["/ironclad-logo.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
