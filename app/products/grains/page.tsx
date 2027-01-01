import type {Metadata} from "next";
import {PageFrame,InfoBlock} from "@/components/marketing";
export const metadata:Metadata={title:"Indian Grains & Sourcing",description:"Explore grain sourcing enquiries with VAAAV NATURAL. Product specifications, origin and availability are confirmed individually.",alternates:{canonical:"/products/grains"}};
export default function Grains(){
 return <PageFrame eyebrow="GRAINS · INDIA" title="Grains for considered sourcing." lead="A dedicated category for grain-related sourcing enquiries. Product selection, origin, grade, quantity, packing and destination requirements are confirmed individually.">
  <InfoBlock title="Grain enquiries"><p>Share the grain type you are looking for and your required specifications. We will assess suitable sourcing options and supplier availability against your enquiry.</p></InfoBlock>
  <InfoBlock title="Buyer information"><p>Please provide product type, quality or grade, quantity, packing format, destination country and target shipment period.</p></InfoBlock>
  <InfoBlock title="Destination-specific requirements"><p>Import-country testing, documentation, certifications and compliance checks will be identified after the destination and buyer specifications are known. Applicable requirements and costs will be assessed separately.</p></InfoBlock>
  <p className="availability-note">This page is for sourcing enquiries, not a live stock list. Product identity, supplier capacity, availability and export eligibility must be verified for each transaction.</p>
 </PageFrame>
}
