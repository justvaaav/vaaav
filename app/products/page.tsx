import type {Metadata} from "next";
import Link from "next/link";
import {headers} from "next/headers";
import {PageFrame} from "@/components/marketing";
import {getMarketContext,prioritizeByMarket} from "@/lib/market-priorities";
export const metadata:Metadata={title:"Indian Products & Sourcing Categories",description:"Explore Indian rice, grains, agricultural products, forest and natural products, and traditional handicrafts through VAAAV NATURAL.",alternates:{canonical:"/products"}};
const groups=[
 {marketKey:"rice" as const,name:"Rice",desc:"Explore selected Indian rice varieties, including black rice and Karuppukavuni. Specifications and availability are confirmed per enquiry.",url:"/products/rice",tag:"RICE",visual:"rice"},
 {marketKey:"millets" as const,name:"Grains",desc:"A separate sourcing category for grain enquiries. Product type, origin, specifications and supplier availability are confirmed individually.",url:"/products/grains",tag:"GRAINS",visual:"grains"},
 {marketKey:"millets" as const,name:"Millets, Pulses & Spices",desc:"Agricultural products sourced against product-specific buyer requirements.",url:"/products/millets",tag:"AGRICULTURE",visual:"agriculture"},
 {marketKey:"forest" as const,name:"Forest & Natural Products",desc:"Forest foods and natural plant products, subject to lawful sourcing and product-specific checks.",url:"/products/forest-natural",tag:"FOREST & NATURAL",visual:"forest"},
 {marketKey:"handicrafts" as const,name:"Handicrafts & Traditional Products",desc:"Nirmal art and paintings, wooden toys and other traditional craft products.",url:"/products/handicrafts",tag:"HANDICRAFTS",visual:"craft"}
];
export default async function Products(){
 const requestHeaders=await headers();
 const market=getMarketContext(requestHeaders.get("x-vercel-ip-country"));
 const orderedGroups=prioritizeByMarket(groups,market.order);
 const marketNote=market.countryCode!=="GLOBAL"?"Prioritised for visitors in "+market.countryName+".":"Showing the general product portfolio.";
 return <PageFrame eyebrow="PRODUCT GROUPS" title="Indian products for considered sourcing." lead="Explore our sourcing groups. Rice and grains are presented separately for easier discovery. Specific products, origin, specifications, supplier capability, availability and commercial terms are confirmed for each enquiry."><div className="market-context-note">{marketNote} All product groups remain available.</div><div className="product-grid product-grid-groups">{orderedGroups.map((item,i)=><article className="product-card" key={item.name}><div className={"product-visual visual-"+i+" visual-"+item.visual} style={item.visual==="rice"?{backgroundImage:"linear-gradient(0deg,rgba(16,39,24,.28),rgba(16,39,24,.02)),url('https://simplywholefoods.co.nz/cdn/shop/collections/rices-varitied_3a4f51b6-69ef-4a59-935f-b83d308e680e.png?v=1781329162&width=1500')}:undefined}><span>{item.tag}</span><b>0{i+1}</b>{item.visual!=="rice"&&<div className="visual-orb"/>}</div><div className="product-info"><h3>{item.name}</h3><p>{item.desc}</p><Link href={item.url}>Explore category <span>↗</span></Link></div></article>)}</div><p className="availability-note">Country-based ordering is an initial market-relevance guide, not a live demand forecast. Listings describe areas of sourcing interest, not confirmed inventory. Product legality, supplier capacity, certifications, export eligibility and availability must be checked for each product and destination.</p></PageFrame>;
}
