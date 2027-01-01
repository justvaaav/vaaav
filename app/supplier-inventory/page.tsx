import type { Metadata } from "next";
import { PageFrame, InfoBlock } from "@/components/marketing";
import SupplierListingForm from "@/components/SupplierListingForm";

export const metadata: Metadata = {
  title: "List Your Products | VAAAV NATURAL",
  description: "Farmers and suppliers can submit available agricultural products for review by VAAAV NATURAL.",
  alternates: { canonical: "/supplier-inventory" },
};

export default function SupplierInventory() {
  return <PageFrame eyebrow="FARMER & SUPPLIER STOCK LISTING" title="List the products you currently have available." lead="Submit each available product with its variety, source location, quantity and supply period. VAAAV NATURAL reviews every listing before it is visible to consumers.">
    <InfoBlock title="How product diversion works">
      <p>When a consumer enquires about an approved listing, the system identifies the supplier linked to that exact product record and sends that supplier a WhatsApp notification through VAAAV NATURAL. Supplier and consumer contact details are not shared with one another.</p>
    </InfoBlock>
    <InfoBlock title="Submit your available stock"><SupplierListingForm /></InfoBlock>
    <p className="availability-note">Submitting a listing does not make it public immediately. VAAAV NATURAL must review and approve it. WhatsApp alerts require the supplier's valid WhatsApp number, opt-in and an approved Meta message template.</p>
  </PageFrame>;
}
