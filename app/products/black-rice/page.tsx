import type {Metadata} from "next";
import {PageFrame,InfoBlock} from "@/components/marketing";

export const metadata:Metadata={
  title:"Indian Black Rice & Karuppukavuni Sourcing",
  description:"Enquire about black rice and Karuppukavuni, a traditional black rice variety associated with Tamil Nadu. Confirm specifications and destination requirements with VAAAV NATURAL.",
  alternates:{canonical:"/products/black-rice"}
};

export default function BlackRice(){
  return <PageFrame eyebrow="RICE SOURCING · INDIA" title="Black rice sourcing from India." lead="Explore black rice options, including traditional Karuppukavuni. Product identity, specifications and supply are confirmed for each buyer enquiry.">
    <InfoBlock title="Black Rice">
      <p>Pigmented rice with a naturally deep purple-to-black bran layer. Grain type, processing, grade and availability depend on the specific source and buyer requirement.</p>
    </InfoBlock>
    <InfoBlock title="Karuppukavuni (Karuppu Kavuni)">
      <p>A traditional black rice variety associated with Tamil Nadu, India. It is recognised for its dark-coloured grain and traditional regional food uses, including puttu and sweet preparations.</p>
      <p>Variety identity and grain characteristics will be confirmed with the supplier for each enquiry.</p>
    </InfoBlock>
    <InfoBlock title="Buyer specifications">
      <p>Share the preferred variety, grain and quality specifications, required quantity, packing format, destination country and target shipment schedule.</p>
    </InfoBlock>
    <InfoBlock title="Destination-specific testing — to be assessed later">
      <p>Import-country laboratory tests, certifications and compliance checks will be identified after the buyer’s destination and product specifications are known. Applicable requirements and testing costs will be assessed and quoted separately before proceeding.</p>
    </InfoBlock>
    <p className="availability-note">Supply is subject to supplier identification, sample or specification review and availability confirmation. This page does not represent live inventory or completed destination-specific testing or certification.</p>
  </PageFrame>
}
