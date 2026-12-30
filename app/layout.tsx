import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
 metadataBase: new URL("https://www.vaaavnaturalfpcl.com"),
 title: { default: "VAAAV NATURAL | Indian Products & Sourcing", template: "%s | VAAAV NATURAL" },
 description: "Explore Indian rice, millets, pulses, spices, forest and natural products, and traditional handicrafts for sourcing enquiries with VAAAV NATURAL.",
 applicationName: "VAAAV NATURAL", alternates: { canonical: "/" },
 openGraph: { title: "VAAAV NATURAL", description: "Connecting Indian Products and Producers to Buyers", type: "website", locale: "en_IN", url: "https://www.vaaavnaturalfpcl.com" },
 robots: { index: true, follow: true },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
 const organization = { "@context":"https://schema.org", "@type":"Organization", name:"VAAAV NATURAL", legalName:"VAAAV NATURAL Farmer Producer Company Limited", url:"https://www.vaaavnaturalfpcl.com", email:"info@vaaavnaturalfpcl.com", identifier:"U01301TS2025PTC199002", address:{"@type":"PostalAddress", streetAddress:"5-3-221, Vidyanagar Colony", addressLocality:"Kamareddy", postalCode:"503111", addressRegion:"Telangana", addressCountry:"IN"}, contactPoint:{ "@type":"ContactPoint", contactType:"business enquiries", email:"info@vaaavnaturalfpcl.com", telephone:"+91-8885445486" } };
 return <html lang="en"><body>{children}<script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(organization)}} /></body></html>;
}
