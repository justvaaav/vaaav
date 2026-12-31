import type {Metadata} from "next";
import Link from "next/link";
import {headers} from "next/headers";
import {PageFrame} from "@/components/marketing";
import {getMarketContext,prioritizeByMarket} from "@/lib/market-priorities";
export const metadata:Metadata={title:"Indian Products & Sourcing Categories",description:"Explore Indian rice and grains, agricultural products, forest and natural products, and traditional handicrafts through VAAAV NATURAL.",alternates:{canonical:"/products"}};
const groups=[
 {marketKey:"rice" as const,name:"Rice & Grains",desc:"Black rice and other traditional Indian rice varieties, subject to variety and supplier confirmation.",url:"/products/rice",tag:"RICE & GRAINS"},
 {marketKey:"millets" as const,name:"Agricultural Products",desc:"Millets, pulses and spices sourced against product-specific buyer requirements.",url:"/products/millets",tag:"AGRICULTURE"},
 {marketKey:"forest" as const,name:"Forest & Natural Products",desc:"Forest foods and natural plant products, subject to lawful sourcing and product-specific checks.",url:"/products/forest-natural",tag:"FOREST & NATURAL"},
 {marketKey:"handicrafts" as const,name:"Handicrafts & Traditional Products",desc:"Nirmal art and paintings, wooden toys and other traditional craft products.",url:"/products/handicrafts",tag:"HANDICRAFTS"}
];
export default async function Products(){
 const requestHeaders=await headers();
 const market=getMarketContext(requestHeaders.get("x-vercel-ip-country"));
 const orderedGroups=prioritizeByMarket(groups,market.order);
 const marketNote=market.countryCode!=="GLOBAL"?"Prioritised for visitors in "+market.countryName+".":"Showing the general product portfolio.";
 return <PageFrame eyebrow="PRODUCT GROUPS" title="Indian products for considered sourcing." lead="Explore our sourcing groups. The display order is tailored to the visitor's country as a guide to market relevance. Specific products, origin, specifications, supplier capability, availability and commercial terms are confirmed for each enquiry."><div className="market-context-note">{marketNote} All product groups remain available.</div><div className="product-grid product-grid-groups">{orderedGroups.map((item,i)=><article className="product-card" key={item.name}><div className={"product-visual visual-"+i}><span>{item.tag}</span><b>0{i+1}</b><div className="visual-orb"/></div><div className="product-info"><h3>{item.name}</h3><p>{item.desc}</p>{item.marketKey==="millets"?<div className="category-links"><Link href="/products/millets">Millets ↗</Link><Link href="/products/pulses">Pulses ↗</Link><Link href="/products/spices">Spices ↗</Link></div>:<Link href={item.url}>Explore group <span>↗</span></Link>}</div></article>)}</div><p className="availability-note">Country-based ordering is an initial market-relevance guide, not a live demand forecast. Listings describe areas of sourcing interest, not confirmed inventory. Product legality, supplier capacity, certifications, export eligibility and availability must be checked for each product and destination.</p></PageFrame>;
}
