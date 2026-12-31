import Link from "next/link";
import { SiteHeader, SiteFooter } from "@/components/marketing";

const groups = [
  { number:"01", tag:"RICE & GRAINS", title:"Heritage Rice & Grains", copy:"Black rice, traditional rice varieties and selected Indian grains. Variety, origin and specifications are confirmed for each enquiry.", href:"/products/rice", tone:"rice" },
  { number:"02", tag:"MILLET & AGRICULTURE", title:"Millets & Agricultural Produce", copy:"Kodo, little, foxtail and other millets, pulses and spices sourced against buyer requirements.", href:"/products/millets", tone:"millet" },
  { number:"03", tag:"FOREST & NATURAL", title:"Forest & Natural Products", copy:"Selected forest foods and natural plant products, subject to lawful sourcing, product checks and applicable regulations.", href:"/products/forest-natural", tone:"forest" },
  { number:"04", tag:"CRAFT & HERITAGE", title:"Traditional Handicrafts", copy:"Nirmal art and paintings, wooden toys and selected traditional craft products from India.", href:"/products/handicrafts", tone:"craft" },
];

const principles = [
  ["01","Understand the requirement","Product, variety, grade, quantity, destination and delivery expectations."],
  ["02","Identify sourcing options","We review potential producers, processors and suppliers relevant to the enquiry."],
  ["03","Review samples & specifications","Where available, samples and measurable quality parameters are discussed and evaluated."],
  ["04","Confirm terms before commitment","Availability, seller role, documents, pricing, logistics and responsibilities are agreed."],
];

export default function Home() {
  return <main className="corp-home">
    <SiteHeader />
    <section className="corp-hero">
      <div className="corp-hero-image" role="img" aria-label="Indian farmers working in a green paddy field" />
      <div className="corp-hero-overlay" />
      <div className="container corp-hero-inner">
        <div className="corp-hero-copy">
          <div className="corp-kicker"><span /> INDIA · SOURCING · GLOBAL TRADE</div>
          <p className="corp-overline">VAAAV NATURAL FARMER PRODUCER COMPANY LIMITED</p>
          <h1>India’s natural and agricultural produce.<br/><em>Connected with global buyers.</em></h1>
          <p className="corp-hero-lead">A sourcing and trade partner connecting international buyers with Indian agricultural produce, heritage grains, forest and natural products, and selected traditional handicrafts.</p>
          <div className="corp-actions">
            <Link className="corp-button corp-button-primary" href="/buyers">For International Buyers <span>↗</span></Link>
            <Link className="corp-button corp-button-outline" href="/products">Explore Product Range</Link>
          </div>
          <div className="corp-hero-foot"><span>INDIA-BASED SOURCING</span><i /> <span>SPECIFICATION-LED ENQUIRIES</span><i /> <span>TRANSPARENT TRADE</span></div>
        </div>
        <div className="corp-hero-note"><span className="corp-note-index">01 / OUR APPROACH</span><strong>Source with clarity.<br/>Trade with confidence.</strong><small>Product details and commercial terms are confirmed enquiry by enquiry.</small></div>
      </div>
    </section>

    <section className="corp-trust-strip"><div className="container corp-trust-grid">
      <div><b>INDIA</b><span>Origin-focused sourcing</span></div>
      <div><b>FPC</b><span>Registered Indian company</span></div>
      <div><b>B2B</b><span>Buyer-led enquiries</span></div>
      <div><b>QA</b><span>Sample & specification review</span></div>
    </div></section>

    <section className="corp-section corp-products" id="products"><div className="container">
      <div className="corp-section-heading"><div><div className="corp-eyebrow">OUR PORTFOLIO <span>—</span> SOURCED FROM INDIA</div><h2>Products with origin.<br/><em>Possibilities with purpose.</em></h2></div><p>Explore our key sourcing categories. Product availability, origin, grade, supplier capability and export eligibility are checked for each specific requirement.</p></div>
      <div className="corp-product-grid">{groups.map((g)=><article className="corp-product-card" key={g.number}>
        <Link href={g.href} className={"corp-product-art "+g.tone} aria-label={"Explore "+g.title}><span>{g.tag}</span><b>{g.number}</b><i /></Link>
        <div className="corp-product-copy"><h3>{g.title}</h3><p>{g.copy}</p><Link href={g.href}>Explore category <span>↗</span></Link></div>
      </article>)}</div>
      <div className="corp-product-foot"><span>Looking for a specific Indian product?</span><Link href="/contact">Send your sourcing requirement ↗</Link></div>
    </div></section>

    <section className="corp-buyer-band"><div className="container corp-buyer-grid">
      <div className="corp-buyer-visual"><div className="corp-map-card"><span>INDIA · SOURCING NETWORK</span><div className="corp-map-ring ring-a"/><div className="corp-map-ring ring-b"/><i className="map-dot dot-a"/><i className="map-dot dot-b"/><i className="map-dot dot-c"/><strong>One sourcing desk.<br/><em>Multiple product pathways.</em></strong></div></div>
      <div className="corp-buyer-copy"><div className="corp-eyebrow light">FOR INTERNATIONAL BUYERS <span>—</span></div><h2>Your requirement<br/>sets the <em>direction.</em></h2><p>Whether you are sourcing black rice, millets, pulses, spices or selected natural products, start with the product and destination requirements. We review suitable sourcing possibilities and clarify the next steps with you.</p>
        <ul><li>Product, variety and country of origin</li><li>Grade, specifications and sample discussions</li><li>Quantity, packaging and delivery destination</li><li>Quotation and trade-term coordination</li></ul>
        <Link className="corp-button corp-button-light" href="/buyers">Buyer Information & Enquiry <span>↗</span></Link>
      </div>
    </div></section>

    <section className="corp-section corp-quality"><div className="container">
      <div className="corp-section-heading"><div><div className="corp-eyebrow">QUALITY & SOURCING <span>—</span> CLEAR BY DESIGN</div><h2>Specifications first.<br/><em>Verification before commitment.</em></h2></div><p>Quality is product-specific. We do not assume a grade, laboratory result or certification. The applicable checks and documents are discussed and confirmed for the product and destination market.</p></div>
      <div className="corp-quality-grid">
        <article><span>01</span><h3>General specifications</h3><p>Product name, variety, origin, processing, appearance and packaging preferences.</p></article>
        <article><span>02</span><h3>Sample evaluation</h3><p>Samples may be arranged where available, followed by buyer review and agreed quality checks.</p></article>
        <article><span>03</span><h3>Laboratory verification</h3><p>Moisture, purity, residues, contaminants and other relevant parameters are tested where required and arranged.</p></article>
        <article><span>04</span><h3>Documentation</h3><p>Certificates, traceability records and export documents are provided only where applicable and verified.</p></article>
      </div>
      <div className="corp-quality-link"><p>Need a product-specific technical specification sheet?</p><Link href="/quality-sourcing">How our quality & sourcing process works ↗</Link></div>
    </div></section>

    <section className="corp-process"><div className="container"><div className="corp-eyebrow">A STRUCTURED TRADE PROCESS <span>—</span></div><div className="corp-section-heading"><div><h2>From first enquiry<br/><em>to agreed terms.</em></h2></div><p>Each opportunity moves forward only when the product, supplier, responsibilities and commercial details are sufficiently clear.</p></div>
      <div className="corp-steps">{principles.map((p)=><article key={p[0]}><span>{p[0]}</span><h3>{p[1]}</h3><p>{p[2]}</p></article>)}</div>
    </div></section>

    <section className="corp-visit"><div className="container corp-visit-grid"><div><div className="corp-eyebrow">MEET US IN INDIA <span>—</span></div><h2>See the source.<br/><em>Understand the product.</em></h2></div><div><p>International buyers may request a meeting or sourcing visit in India to discuss product requirements, review available samples and understand potential supply arrangements. Visits and inspections are subject to prior coordination and availability.</p><Link className="corp-button corp-button-dark" href="/contact">Arrange a Discussion <span>↗</span></Link></div></div></section>

    <section className="corp-supplier"><div className="container corp-supplier-grid"><div><div className="corp-eyebrow light">FOR FARMERS, FPOS & SUPPLIERS</div><h2>Grow a trusted<br/><em>trade connection.</em></h2></div><div><p>Farmers, Farmer Producer Organisations, lawful forest-produce collectors, processors, manufacturers and artisans in India are welcome to share product details, location, capacity and business credentials for consideration.</p><Link className="corp-button corp-button-light" href="/farmers-suppliers">Supplier Enquiry <span>↗</span></Link><small>Submitting an enquiry does not guarantee sourcing, purchase or orders.</small></div></div></section>

    <section className="corp-contact"><div className="container corp-contact-grid"><div><div className="corp-eyebrow light">START A CONVERSATION</div><h2>What would you<br/><em>like to source?</em></h2><p>Tell us about your product, quantity and destination market. Our team will review your enquiry.</p><div className="corp-contact-details"><a href="mailto:info@vaaavnaturalfpcl.com">info@vaaavnaturalfpcl.com</a><a href="https://wa.me/918885445486" target="_blank" rel="noreferrer">WhatsApp: +91 88854 45486 ↗</a></div></div>
      <form className="corp-form" action="/api/enquiry" method="POST"><input type="text" name="_honey" style={{display:"none"}} tabIndex={-1} autoComplete="off"/><div className="corp-form-row"><label>Your name<input name="name" required placeholder="Full name"/></label><label>Business email<input name="email" type="email" required placeholder="name@company.com"/></label></div><div className="corp-form-row"><label>Enquiry type<select name="enquiry_type" defaultValue="Buyer / Importer"><option>Buyer / Importer</option><option>Farmer / Supplier</option><option>Processor / Manufacturer</option><option>Business Partner</option></select></label><label>Product of interest<input name="product" placeholder="e.g. Black rice, Kodo millet"/></label></div><label>Requirement details<textarea name="message" required rows={4} placeholder="Product, variety, quantity, destination, specifications and packaging..."/></label><button className="corp-button corp-button-primary" type="submit">Submit Enquiry <span>↗</span></button><small>We use these details only to respond to your enquiry. Please do not include confidential information.</small></form>
    </div></section>

    <SiteFooter />
    <div className="corp-legal"><div className="container"><strong>VAAAV NATURAL Farmer Producer Company Limited</strong><span>Registered Office: 5-3-221, Vidyanagar Colony, Kamareddy – 503111, Telangana, India</span><span>CIN: U01301TS2025PTC199002</span></div></div>
  </main>;
}
