"use client";

import { useMemo, useState } from "react";

type Crop = {
  crop: string;
  variety: string;
  location: string;
  area: string;
  sowing: string;
  harvest: string;
  method: string;
  inputs: string;
  water: string;
  yield: string;
  processing: string;
  storage: string;
  available: string;
  notes: string;
};

const emptyCrop = (): Crop => ({
  crop: "", variety: "", location: "", area: "", sowing: "", harvest: "",
  method: "", inputs: "", water: "", yield: "", processing: "", storage: "",
  available: "", notes: "",
});

export default function SupplierRegistrationForm() {
  const [crops, setCrops] = useState<Crop[]>([emptyCrop()]);
  const [periodStart, setPeriodStart] = useState("2027-01-01");
  const [periodEnd, setPeriodEnd] = useState("2028-12-31");
  const updateCrop = (index: number, key: keyof Crop, value: string) => {
    setCrops((current) => current.map((crop, i) => i === index ? { ...crop, [key]: value } : crop));
  };
  const message = useMemo(() => [
    "VAAAV NATURAL — FARMER / SUPPLIER REGISTRATION",
    "Registration period: " + periodStart + " to " + periodEnd,
    ...crops.map((crop, index) => [
      "",
      "CROP / PRODUCT " + (index + 1),
      ...Object.entries(crop).map(([key, value]) => key.replace(/[A-Z]/g, (letter) => " " + letter).toUpperCase() + ": " + (value || "Not provided")),
    ].join("\n")),
    "",
    "The information above is submitted for VAAAV NATURAL review. It is not a public supplier listing or a direct buyer-supplier introduction.",
  ].join("\n"), [crops, periodStart, periodEnd]);

  return <form className="enquiry-form" action="/api/enquiry" method="POST">
    <input type="hidden" name="_honey" value="" />
    <input type="hidden" name="enquiry_type" value="Farmer / Supplier Registration" />
    <input type="hidden" name="product" value="Multi-crop registration — up to two years" />
    <input type="hidden" name="message" value={message} />
    <div className="form-row">
      <label>Farmer / organisation name<input name="name" required maxLength={120} placeholder="Full name or organisation" /></label>
      <label>Email address<input name="email" type="email" required maxLength={254} placeholder="Email for VAAAV NATURAL to contact you" /></label>
    </div>
    <div className="form-row">
      <label>Mobile / WhatsApp number<input name="phone" type="tel" maxLength={30} placeholder="Private — shared with VAAAV NATURAL only" /></label>
      <label>Supplier type<select name="supplier_type" defaultValue="Farmer"><option>Farmer</option><option>Farmer Producer Organisation (FPO)</option><option>Producer group / cooperative</option><option>Processor / manufacturer</option><option>Artisan / craft maker</option><option>Other supplier</option></select></label>
    </div>
    <h3>Crop and product information period</h3>
    <p>Enter crops grown, harvested or planned during a period of up to two years. Add a separate entry for every crop, variety or production cycle.</p>
    <div className="form-row">
      <label>From<input type="date" value={periodStart} onChange={(event) => setPeriodStart(event.target.value)} required /></label>
      <label>To<input type="date" value={periodEnd} min={periodStart} onChange={(event) => setPeriodEnd(event.target.value)} required /></label>
    </div>
    {crops.map((crop, index) => <section key={index} style={{border:"1px solid #dcded3",borderRadius:12,padding:18,margin:"18px 0"}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:12}}>
        <h3 style={{margin:0}}>Crop / Product {index + 1}</h3>
        {crops.length > 1 && <button type="button" className="button" onClick={() => setCrops((current) => current.filter((_, i) => i !== index))}>Remove</button>}
      </div>
      <div className="form-row">
        <label>Crop / product name<input value={crop.crop} onChange={(e) => updateCrop(index,"crop",e.target.value)} required placeholder="e.g. Rice, turmeric, millet" /></label>
        <label>Variety / local name<input value={crop.variety} onChange={(e) => updateCrop(index,"variety",e.target.value)} placeholder="Variety or local name" /></label>
      </div>
      <label>Farm / source location<input value={crop.location} onChange={(e) => updateCrop(index,"location",e.target.value)} placeholder="Village, mandal, district, state" /></label>
      <div className="form-row">
        <label>Area / production scale<input value={crop.area} onChange={(e) => updateCrop(index,"area",e.target.value)} placeholder="Acres, hectares or units" /></label>
        <label>Cultivation / production method<input value={crop.method} onChange={(e) => updateCrop(index,"method",e.target.value)} placeholder="Traditional, natural, irrigated, rain-fed..." /></label>
      </div>
      <div className="form-row">
        <label>Sowing / production start<input type="date" value={crop.sowing} onChange={(e) => updateCrop(index,"sowing",e.target.value)} /></label>
        <label>Expected / actual harvest<input type="date" value={crop.harvest} onChange={(e) => updateCrop(index,"harvest",e.target.value)} /></label>
      </div>
      <label>Seeds, fertilisers and crop-protection inputs<textarea rows={2} value={crop.inputs} onChange={(e) => updateCrop(index,"inputs",e.target.value)} placeholder="Seed source, fertilisers, pesticides or other inputs used" /></label>
      <div className="form-row">
        <label>Water / irrigation details<input value={crop.water} onChange={(e) => updateCrop(index,"water",e.target.value)} placeholder="Rain-fed, borewell, canal, drip..." /></label>
        <label>Yield / quantity<input value={crop.yield} onChange={(e) => updateCrop(index,"yield",e.target.value)} placeholder="Expected or harvested quantity and unit" /></label>
      </div>
      <div className="form-row">
        <label>Processing / grading<input value={crop.processing} onChange={(e) => updateCrop(index,"processing",e.target.value)} placeholder="Cleaning, drying, milling, grading..." /></label>
        <label>Storage / packing<input value={crop.storage} onChange={(e) => updateCrop(index,"storage",e.target.value)} placeholder="Storage conditions and packing available" /></label>
      </div>
      <label>Availability / season<input value={crop.available} onChange={(e) => updateCrop(index,"available",e.target.value)} placeholder="Available quantity, month/season, repeat supply" /></label>
      <label>Additional details<textarea rows={2} value={crop.notes} onChange={(e) => updateCrop(index,"notes",e.target.value)} placeholder="Quality details, traceability, documents or other information" /></label>
    </section>)}
    <button type="button" className="button" onClick={() => setCrops((current) => [...current, emptyCrop()])}>+ Add another crop / product</button>
    <p style={{marginTop:20}}>Your contact details and crop information are sent to VAAAV NATURAL for review. They are not displayed to buyers on this website. VAAAV NATURAL will handle any subsequent buyer communication and commercial coordination.</p>
    <button className="button button-primary" type="submit">Submit Registration to VAAAV NATURAL ↗</button>
    <small>At present, submissions are delivered to VAAAV NATURAL by email. Online accounts, save-and-resume, document uploads and a secure admin database are not yet enabled. Do not submit highly sensitive personal or financial information.</small>
  </form>;
}
