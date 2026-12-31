import type { Metadata } from "next";
import Link from "next/link";
import { PageFrame, InfoBlock } from "@/components/marketing";

export const metadata: Metadata = {
  title: "Plan Your Visit to India | VAAAV NATURAL",
  description: "Arrange a discussion with VAAAV NATURAL to explore Indian agricultural sourcing, review available samples and understand potential supplier connections.",
  alternates: { canonical: "/visit-india" },
};

export default function VisitIndia() {
  return (
    <PageFrame
      eyebrow="WELCOME TO INDIA"
      title="Plan Your Visit to India"
      lead="Explore India's agricultural diversity through a planned business discussion with VAAAV NATURAL. Share your interests in advance so we can understand your requirements and discuss possible next steps."
    >
      <InfoBlock title="Discuss your sourcing requirements">
        Tell us the products, varieties, estimated quantities and destination market you are interested in. This helps us prepare for a focused conversation.
      </InfoBlock>
      <InfoBlock title="Review product information and samples">
        Where suitable options are available, we can discuss relevant product details and the possibility of reviewing samples. Sample availability and arrangements are confirmed individually.
      </InfoBlock>
      <InfoBlock title="Explore producer and supplier connections">
        Depending on the product and arrangements, discuss potential interactions with relevant producer groups, processors or suppliers. Visits and meetings are subject to prior confirmation.
      </InfoBlock>
      <InfoBlock title="Plan the discussion in advance">
        Please share your preferred dates, areas of interest and visit objectives. Travel, accommodation, local transport and third-party visits should be arranged and confirmed separately.
      </InfoBlock>
      <div style={{ marginTop: 28 }}>
        <Link className="button button-primary" href="/contact">Request a Visit Discussion <span>↗</span></Link>
      </div>
    </PageFrame>
  );
}
