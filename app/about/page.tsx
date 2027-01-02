import type {Metadata} from "next";
import Image from "next/image";
import {PageFrame,InfoBlock} from "@/components/marketing";
export const metadata:Metadata={title:"About VAAAV NATURAL. FPCL | Our Organisation",description:"A brief introduction to VAAAV NATURAL. FPCL, its farmer-centred origins and its evolving role connecting farmers, suppliers and international buyers.",alternates:{canonical:"/about"}};
export default function About(){return <PageFrame eyebrow="ABOUT VAAAV NATURAL. FPCL" title="An evolving platform connecting farmers with wider opportunities." lead="VAAAV NATURAL. FPCL is an India-based farmer-centred organisation developing a coordinated platform for agricultural knowledge, product sourcing, supplier connections and domestic and international trade.">
<section style={{maxWidth:980,margin:"0 auto 42px"}}>
<div style={{display:"grid",gridTemplateColumns:"repeat(2,minmax(0,1fr))",gap:28,alignItems:"start",textAlign:"center"}}>
<figure style={{margin:0}}>
<div style={{position:"relative",width:"100%",height:360,overflow:"hidden",borderRadius:18,background:"#edf1e9"}}>
<Image src="/images/surabhi-sridhar-sharma.webp" alt="Surabhi Sridhar Sharma" fill sizes="(max-width:700px) 46vw, 460px" style={{objectFit:"cover",objectPosition:"center top"}}/>
</div>
<figcaption style={{paddingTop:14,fontWeight:700,color:"#183e32"}}>Surabhi Sridhar Sharma</figcaption>
</figure>
<figure style={{margin:0}}>
<div style={{position:"relative",width:"100%",height:360,overflow:"hidden",borderRadius:18,background:"#edf1e9"}}>
<Image src="/images/subash.webp" alt="Padma Shri Subhash Palekar" fill sizes="(max-width:700px) 46vw, 460px" style={{objectFit:"cover",objectPosition:"center top"}}/>
</div>
<figcaption style={{paddingTop:14,fontWeight:700,color:"#183e32"}}>Padma Shri Subhash Palekar</figcaption>
</figure>
</div>
</section>
<InfoBlock title="A brief introduction">Emerging from a commitment to the self-sustainability of small and marginal farmers, VAAAV NATURAL. FPCL took shape through the encouragement and cooperation of aspiring farmers from Sadashivanagar Mandal, Kamareddy District, Telangana, and was established as a registered FPCL in 2025. The journey towards farmer self-reliance that inspired this initiative had been underway since 2013–2014, with the idea of forming an FPO/FPCL taking shape in 2015.</InfoBlock>
<InfoBlock title="From a connecting website to a wider information platform">VAAAV NATURAL. FPCL is being presented as a connecting website for farmers, suppliers and international importers. At the same time, the platform is being developed into a broader information website, bringing together agricultural knowledge, natural farming perspectives, product categories, farmer and supplier information, quality and sourcing guidance, and domestic and international trade opportunities. The website reflects an evolving structure, with more sections and services being progressively brought together.</InfoBlock>
<InfoBlock title="Our approach">Our outlook is inspired by farmer self-sustainability and the natural farming work popularised by Padma Shri Subhash Palekar. We value the relationship between soil, crops, water, plants, animals and the wider living ecosystem. We aim to connect this respect for nature with responsible sourcing, clear communication and practical market access.</InfoBlock>
<InfoBlock title="One coordinated point of connection">Buyer enquiries and supplier communication are coordinated through VAAAV NATURAL. FPCL. Farmers' and suppliers' personal contact details are not openly displayed to buyers through the website. Product availability, specifications, supplier capability, documentation, compliance and transaction responsibilities are reviewed and confirmed for each enquiry.</InfoBlock>
<div style={{textAlign:"center",padding:"24px 12px 8px",color:"#183e32"}}>
<h2 style={{fontFamily:"Manrope,sans-serif",fontSize:24}}>VAAAV NATURAL. FPCL</h2>
<p style={{fontWeight:600}}>Rooted in Nature. Growing Together. Connecting Markets.</p>
</div>
</PageFrame>}
