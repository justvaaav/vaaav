import type { Metadata } from "next";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
export const metadata: Metadata = {
 metadataBase: new URL("https://www.vaaavnaturalfpcl.com"),
 title: { default: "VAAAV NATURAL. FPCL | India Sourcing & Global Trade", template: "%s | VAAAV NATURAL. FPCL" },
 description: "VAAAV NATURAL. FPCL Farmer Producer Company Limited connects global buyers with Indian agricultural produce, heritage rice and grains, millets, pulses, spices, forest and natural products, and selected traditional handicrafts through requirement-led sourcing.",
 applicationName: "VAAAV NATURAL. FPCL", alternates: { canonical: "/" },
 openGraph: { title: "VAAAV NATURAL. FPCL | India Sourcing & Global Trade", description: "Connecting global buyers with Indian agricultural produce, natural products and traditional crafts.", type: "website", locale: "en_IN", url: "https://www.vaaavnaturalfpcl.com", siteName: "VAAAV NATURAL. FPCL" },
 twitter: { card: "summary_large_image", title: "VAAAV NATURAL. FPCL | India Sourcing & Global Trade", description: "India-based sourcing for agricultural produce, natural products and traditional handicrafts." },
 keywords: ["India agricultural sourcing", "Indian black rice supplier", "Indian millet sourcing", "Indian pulses and spices", "forest natural products India", "VAAAV NATURAL. FPCL FPCL"],
 robots: { index: true, follow: true },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
 const organization = { "@context":"https://schema.org", "@type":"Organization", name:"VAAAV NATURAL. FPCL", legalName:"VAAAV NATURAL FPCL Farmer Producer Company Limited", url:"https://www.vaaavnaturalfpcl.com", email:"info@vaaavnaturalfpcl.com", identifier:"U01301TS2025PTC199002", address:{"@type":"PostalAddress", streetAddress:"5-3-221, Vidyanagar Colony", addressLocality:"Kamareddy", postalCode:"503111", addressRegion:"Telangana", addressCountry:"IN"}, contactPoint:{ "@type":"ContactPoint", contactType:"business enquiries", email:"info@vaaavnaturalfpcl.com", telephone:"+91-8885445486" } };
 return <html lang="en"><body>{children}<Analytics/><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(organization)}} /></body></html>;
}
