import type {Metadata} from "next";
import Link from "next/link";
import {PageFrame,InfoBlock} from "@/components/marketing";

export const metadata:Metadata={
  title:"Indian Rice Varieties & Sourcing",
  description:"Explore black rice and Karuppukavuni, a traditional black rice variety from Tamil Nadu. Confirm specifications and destination requirements with VAAAV NATURAL.",
  alternates:{canonical:"/products/rice"}
};

export default function Rice(){
  return <PageFrame eyebrow="RICE & GRAINS · INDIA" title="Indian rice varieties for sourcing enquiries." lead="A concise introduction to selected Indian rice varieties. Final variety, origin, grade, quantity, packing and destination details are confirmed for each enquiry.">
    <InfoBlock title="Black Rice">
      <p>Pigmented rice with a naturally deep purple-to-black bran layer. Specific grain type, processing, grade and availability are confirmed against buyer requirements.</p>
      <Link href="/products/black-rice" style={{color:"#526c42",fontWeight:700}}>Explore Black Rice ↗</Link>
    </InfoBlock>
    <InfoBlock title="Karuppukavuni (Karuppu Kavuni)">
      <p>A traditional black rice variety associated with Tamil Nadu. Known for its dark-coloured grain and traditional regional food uses, including puttu and sweet preparations.</p>
      <p><strong>Origin:</strong> Tamil Nadu, India · <strong>Type:</strong> Traditional black rice</p>
      <p>Variety identity, grain characteristics, processing and supply availability are subject to confirmation.</p>
    </InfoBlock>
    <InfoBlock title="Buyer information">
      <p>Please share the required variety, quality specifications, quantity, packing format, destination country and target shipment period.</p>
    </InfoBlock>
    <InfoBlock title="Destination-specific testing — to be assessed later">
      <p>Any laboratory tests, certifications or compliance checks required by the importing country will be identified after the destination and buyer specifications are known. Applicable testing requirements and costs will be assessed and quoted separately before proceeding.</p>
    </InfoBlock>
    <p className="availability-note">These are product sourcing categories, not confirmed stock. Product identity, supplier capacity, food safety requirements and export eligibility must be verified for each transaction. No destination-specific tests or certifications are represented as completed.</p>
  </PageFrame>
}
