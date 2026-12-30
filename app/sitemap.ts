import type { MetadataRoute } from "next";
const base = "https://www.vaaavnaturalfpcl.com";
const paths = ["/","/products","/products/rice","/products/black-rice","/products/millets","/products/pulses","/products/spices","/products/forest-natural","/products/handicrafts","/why-india","/why-vaaav-natural","/buyers","/farmers-suppliers","/quality-sourcing","/about","/contact","/privacy-policy","/terms"];
export default function sitemap(): MetadataRoute.Sitemap {
  return paths.map((path) => ({ url: base + path, changeFrequency: path === "/" ? "weekly" : "monthly", priority: path === "/" ? 1 : path.startsWith("/products") ? 0.85 : 0.7 }));
}
