"use client";

import { useState } from "react";

export default function SupplierListingForm() {
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState("");
  const [error, setError] = useState("");

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setBusy(true); setResult(""); setError("");
    try {
      const response = await fetch("/api/supplier-listings", { method: "POST", body: new FormData(form) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Submission failed.");
      setResult(data.message || "Submitted to VAAAV NATURAL.");
      form.reset();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Submission failed.");
    } finally { setBusy(false); }
  }

  return <form className="enquiry-form" onSubmit={submit}>
    <input type="hidden" name="_honey" value="" />
    <div className="form-row">
      <label>Farmer / supplier name<input name="name" required maxLength={120} /></label>
      <label>Email address<input name="email" type="email" required maxLength={254} /></label>
    </div>
    <div className="form-row">
      <label>WhatsApp number with country code<input name="phone" type="tel" required placeholder="+91 9XXXXXXXXX" /></label>
      <label>Supplier type<select name="supplier_type" defaultValue="Farmer"><option>Farmer</option><option>FPO / Cooperative</option><option>Trader / Supplier</option><option>Processor / Manufacturer</option><option>Other</option></select></label>
    </div>
    <h3>Product / stock details</h3>
    <div className="form-row">
      <label>Product name<input name="product" required placeholder="e.g. Black rice, turmeric, red gram" /></label>
      <label>Variety / grade<input name="variety" placeholder="Variety, grade or specification" /></label>
    </div>
    <label>Village, district and state<input name="location" required placeholder="Source location" /></label>
    <div className="form-row">
      <label>Available quantity<input name="quantity" required placeholder="e.g. 2,000" /></label>
      <label>Unit<select name="unit" defaultValue="kg"><option value="kg">kg</option><option value="quintal">Quintal</option><option value="tonne">Tonne</option><option value="litre">Litre</option><option value="pieces">Pieces</option><option value="other">Other</option></select></label>
    </div>
    <div className="form-row">
      <label>Available from<input name="available_from" type="date" /></label>
      <label>Available until<input name="available_until" type="date" /></label>
    </div>
    <label>Additional details<textarea name="details" rows={3} maxLength={2000} placeholder="Packing, processing, crop season, quality details..." /></label>
    <label style={{display:"flex",gap:10,alignItems:"flex-start"}}><input type="checkbox" name="whatsapp_opt_in" value="yes" required style={{width:"auto",marginTop:4}} /> I agree to receive product enquiry notifications from VAAAV NATURAL through WhatsApp at the number provided.</label>
    <p>Your contact details remain private with VAAAV NATURAL. This product listing is reviewed before it can appear to consumers. All buyer communication is routed through VAAAV NATURAL.</p>
    <button className="button button-primary" type="submit" disabled={busy}>{busy ? "Submitting..." : "Submit Product for Review ↗"}</button>
    {result && <p role="status">{result}</p>}
    {error && <p role="alert">{error}</p>}
  </form>;
}
