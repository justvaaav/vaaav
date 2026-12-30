import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://vaaavnaturalfpcl.com"),
  title: { default: "VAAAV NATURAL | Connecting Indian Agriculture to Global Markets", template: "%s | VAAAV NATURAL" },
  description: "A trusted Indian sourcing and supply partner for rice, millets, pulses, spices and other agricultural products for global buyers.",
  applicationName: "VAAAV NATURAL",
  openGraph: { title: "VAAAV NATURAL", description: "Connecting Indian Agriculture to Global Markets", type: "website", locale: "en_IN" },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
