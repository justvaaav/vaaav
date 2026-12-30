import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.vaaavnaturalfpcl.com"),
  title: { default: "VAAAV NATURAL | Indian Agricultural Sourcing & Supply", template: "%s | VAAAV NATURAL" },
  description: "Explore Indian black rice, millets, pulses and spices for international sourcing enquiries with VAAAV NATURAL.",
  applicationName: "VAAAV NATURAL",
  alternates: { canonical: "/" },
  openGraph: { title: "VAAAV NATURAL", description: "Connecting Indian Agriculture to Global Markets", type: "website", locale: "en_IN", url: "https://www.vaaavnaturalfpcl.com" },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "VAAAV NATURAL",
    url: "https://www.vaaavnaturalfpcl.com",
    email: "info@vaaavnaturalfpcl.com",
    contactPoint: { "@type": "ContactPoint", contactType: "business enquiries", email: "info@vaaavnaturalfpcl.com", telephone: "+91-8885445486" }
  };
  return <html lang="en"><body>{children}<script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(organization)}} /></body></html>;
}
