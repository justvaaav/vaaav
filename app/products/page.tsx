import type {Metadata} from "next";
import Link from "next/link";
import {headers} from "next/headers";
import {PageFrame} from "@/components/marketing";
import {getMarketContext,prioritizeByMarket} from "@/lib/market-priorities";
export const metadata:Metadata={title:"Indian Products & Sourcing Categories",description:"Explore Indian rice, wheat, sorghum, maize, millets, pulses, spices, herbs, natural and forest produce, vegetables, exotic vegetables and handicrafts through VAAAV NATURAL.",alternates:{canonical:"/products"}};
const groups=[
 {marketKey:"rice" as const,name:"Rice",image:"rice.webp",desc:"Indian rice varieties and buyer-specific sourcing enquiries.",url:"/products/rice",tag:"RICE"},
 {marketKey:"millets" as const,name:"Wheat",image:"wheat.webp",desc:"Wheat sourcing enquiries with grade, quality and destination specifications.",url:"/products/wheat",tag:"WHEAT"},
 {marketKey:"millets" as const,name:"Sorghum",image:"sorghum.webp",desc:"Sorghum (Jowar) enquiries by variety, grain quality and quantity.",url:"/products/sorghum",tag:"SORGHUM"},
 {marketKey:"millets" as const,name:"Maize",image:"maize.webp",desc:"Maize sourcing enquiries with product form and quality requirements.",url:"/products/maize",tag:"MAIZE"},
 {marketKey:"millets" as const,name:"Millets",image:"millets.webp",desc:"Explore millet varieties and product-specific sourcing options.",url:"/products/millets",tag:"MILLETS"},
 {marketKey:"millets" as const,name:"Pulses",image:"pulses.webp",desc:"Pulse varieties sourced against buyer requirements.",url:"/products/pulses",tag:"PULSES"},
 {marketKey:"millets" as const,name:"Spices",image:"spices.webp",desc:"Whole and processed spice sourcing enquiries.",url:"/products/spices",tag:"SPICES"},
 {marketKey:"forest" as const,name:"Herbs",image:"herbs.webp",desc:"Herbs and botanical products, subject to product identification and sourcing verification.",url:"/products/herbs",tag:"HERBS"},
 {marketKey:"forest" as const,name:"Natural & Forest Produce",image:"honey.webp",desc:"Natural products and lawfully sourced forest produce, subject to product, permission and regulatory checks.",url:"/products/natural-forest",tag:"NATURAL & FOREST"},
 {marketKey:"millets" as const,name:"Vegetables",image:"veg.webp",desc:"Indian vegetables sourced against variety, season, grade and destination requirements.",url:"/products/vegetables",tag:"VEGETABLES"},
 {marketKey:"millets" as const,name:"Exotic Vegetables",image:"exo.webp",desc:"Exotic and specialty vegetables, subject to variety, season, quality and destination requirements.",url:"/products/exotic-vegetables",tag:"EXOTIC VEG"},
 {marketKey:"handicrafts" as const,name:"Handicrafts",image:"paintings.webp",desc:"Traditional Indian crafts, artisan products and decorative works.",url:"/products/handicrafts",tag:"HANDICRAFTS"}
];
export default async function Products(){
 const requestHeaders=await headers(); const market=getMarketContext(requestHeaders.get("x-vercel-ip-country"));
 const orderedGroups=prioritizeByMarket(groups,market.order);
 const marketNote=market.countryCode!=="GLOBAL"?"Prioritised for visitors in "+market.countryName+".":"Showing the general product portfolio.";
 return <PageFrame eyebrow="PRODUCT CATEGORIES" title="Explore Indian products for considered sourcing." lead="Browse each product group on its own page. Share your product, quality, quantity and destination requirements and VAAAV NATURAL will coordinate the enquiry.">
 <div className="market-context-note">{marketNote} All categories remain available. <Link href="/available-products">View approved available products ↗</Link></div>
 <div className="product-grid product-grid-groups">{orderedGroups.map((item,i)=><article className="product-card" key={item.name}><div className={"product-visual visual-"+(i%6)} style={{backgroundImage:`linear-gradient(180deg,rgba(15,35,22,.08),rgba(15,35,22,.32)),url(/images/${item.image})`,backgroundSize:"cover",backgroundPosition:"center"}}><span>{item.tag}</span><b>{String(i+1).padStart(2,"0")}</b><div className="visual-orb"/></div><div className="product-info"><h3>{item.name}</h3><p>{item.desc}</p><Link href={item.url}>Explore {item.name} <span>↗</span></Link></div></article>)}</div>
 <p className="availability-note">These pages describe sourcing categories, not confirmed stock. Product identity, supplier capacity, lawful sourcing, applicable certifications, destination compliance, availability and commercial terms must be verified for each transaction.</p>
 </PageFrame>;
}