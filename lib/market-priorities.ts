export type MarketCategory = "rice" | "millets" | "pulses" | "spices" | "forest" | "handicrafts" | "agriculture";
const marketOrder: Record<string, MarketCategory[]> = {
 IN:["rice","millets","pulses","spices","forest","handicrafts"],
 AE:["rice","spices","pulses","millets","forest","handicrafts"], SA:["rice","spices","pulses","millets","forest","handicrafts"], QA:["rice","spices","pulses","millets","forest","handicrafts"], KW:["rice","spices","pulses","millets","forest","handicrafts"], OM:["rice","spices","pulses","millets","forest","handicrafts"], BH:["rice","spices","pulses","millets","forest","handicrafts"],
 DE:["spices","pulses","rice","millets","forest","handicrafts"], FR:["spices","rice","pulses","millets","forest","handicrafts"], PL:["rice","spices","pulses","millets","forest","handicrafts"], GB:["rice","spices","pulses","millets","forest","handicrafts"], NL:["spices","pulses","rice","millets","forest","handicrafts"], BE:["spices","pulses","rice","millets","forest","handicrafts"], IT:["rice","spices","pulses","millets","forest","handicrafts"], ES:["rice","spices","pulses","millets","forest","handicrafts"], SE:["spices","pulses","rice","millets","forest","handicrafts"],
 US:["rice","spices","pulses","millets","handicrafts","forest"], CA:["rice","spices","pulses","millets","handicrafts","forest"], AU:["rice","spices","pulses","millets","handicrafts","forest"], NZ:["rice","spices","pulses","millets","handicrafts","forest"],
 SG:["rice","spices","pulses","millets","forest","handicrafts"], MY:["rice","spices","pulses","millets","forest","handicrafts"]
};
export function getMarketContext(countryHeader:string|null){
 const countryCode=countryHeader?.trim().toUpperCase()||"GLOBAL";
 let countryName="Global visitors";
 if(countryCode!=="GLOBAL"&&/^[A-Z]{2}$/.test(countryCode)){try{countryName=new Intl.DisplayNames(["en"],{type:"region"}).of(countryCode)||"Global visitors"}catch{countryName="Global visitors"}}
 return {countryCode,countryName,order:marketOrder[countryCode]||["rice","millets","pulses","spices","forest","handicrafts"]};
}
export function prioritizeByMarket<T extends {marketKey:MarketCategory}>(items:T[],order:MarketCategory[]){
 const rank=new Map(order.map((key,index)=>[key,index]));
 return [...items].sort((a,b)=>(rank.get(a.marketKey)??999)-(rank.get(b.marketKey)??999));
}
