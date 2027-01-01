"use client";

import { useEffect, useState } from "react";
import { PageFrame } from "@/components/marketing";

type Product = {
  id: string; product_name: string; variety: string | null; source_location: string;
  quantity: string; unit: string; available_from: string | null; available_until: string | null;
  details: string | null;
};

export default function AvailableProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [configured, setConfigured] = useState(true);
  const [selected, setSelected] = useState<Product | null>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [quantity, setQuantity] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    fetch("/api/available-products").then(r => r.json()).then(data => {
      setProducts(data.products || []); setConfigured(data.configured !== false);
    }).catch(() => setStatus("Product listings could not be loaded. Please try again later."));
  }, []);

  async function enquire(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); if (!selected) return;
    setBusy(true); setStatus("");
    try {
      const response = await fetch("/api/product-enquiries", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ listingId: selected.id, name, email, quantity, message }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Enquiry failed.");
      setStatus(data.message || "Your enquiry has been received.");
      setSelected(null); setName(""); setEmail(""); setQuantity(""); setMessage("");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Enquiry failed.");
    } finally { setBusy(false); }
  }

  return <PageFrame eyebrow="APPROVED PRODUCT LISTINGS" title="Explore products currently listed through VAAAV NATURAL." lead="Choose a product listing and send your requirement. The enquiry is routed internally to the supplier who submitted that exact listing; all communication remains with VAAAV NATURAL.">
    {!configured && <p className="availability-note">Live product listings will appear here after the secure inventory database is connected.</p>}
    {configured && products.length === 0 && <p className="availability-note">There are no approved product listings to display at present.</p>}
    <div className="product-grid">
      {products.map(product => <article className="product-card" key={product.id}>
        <div className="product-visual"><span>AVAILABLE LISTING</span><b>↗</b><div className="visual-orb" /></div>
        <div className="product-info">
          <h3>{product.product_name}</h3>
          <p>{product.variety || "Variety / grade to be confirmed"}</p>
          <p><strong>Source:</strong> {product.source_location}</p>
          <p><strong>Listed quantity:</strong> {product.quantity} {product.unit}</p>
          {product.details && <p>{product.details}</p>}
          <button type="button" className="button button-primary" onClick={() => { setSelected(product); setStatus(""); }}>Select this product ↗</button>
        </div>
      </article>)}
    </div>
    {selected && <section className="info-block" style={{marginTop:32}}>
      <h2>Enquire about {selected.product_name}</h2>
      <form className="enquiry-form" onSubmit={enquire}>
        <label>Your name<input value={name} onChange={e => setName(e.target.value)} required maxLength={120} /></label>
        <label>Email address<input type="email" value={email} onChange={e => setEmail(e.target.value)} required maxLength={254} /></label>
        <label>Required quantity<input value={quantity} onChange={e => setQuantity(e.target.value)} placeholder={`Listed: ${selected.quantity} ${selected.unit}`} /></label>
        <label>Requirement / destination details<textarea value={message} onChange={e => setMessage(e.target.value)} rows={3} maxLength={2000} /></label>
        <button className="button button-primary" disabled={busy}>{busy ? "Sending..." : "Send Enquiry to VAAAV NATURAL ↗"}</button>
        <button type="button" className="button" onClick={() => setSelected(null)}>Cancel</button>
      </form>
    </section>}
    {status && <p role="status" className="availability-note">{status}</p>}
  </PageFrame>;
}
