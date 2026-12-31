import Link from "next/link";
import { SiteHeader, SiteFooter } from "@/components/marketing";

const categories = [
  { n:"01", name:"Rice & Grains", desc:"Heritage rice varieties and selected Indian grains.", href:"/products/rice", cls:"rice", tag:"GRAIN HERITAGE" },
  { n:"02", name:"Millets", desc:"Traditional millets sourced against buyer requirements.", href:"/products/millets", cls:"millets", tag:"TRADITIONAL CROPS" },
  { n:"03", name:"Pulses", desc:"Selected pulses with product-specific specifications.", href:"/products/pulses", cls:"pulses", tag:"PLANT PROTEIN" },
  { n:"04", name:"Spices", desc:"Indian spices, with details confirmed for each enquiry.", href:"/products/spices", cls:"spices", tag:"INDIAN FLAVOUR" },
  { n:"05", name:"Forest & Natural", desc:"Selected natural products, subject to lawful sourcing and checks.", href:"/products/forest-natural", cls:"forest", tag:"NATURAL ORIGINS" },
  { n:"06", name:"Handicrafts", desc:"Traditional art, paintings and craft products from India.", href:"/products/handicrafts", cls:"craft", tag:"CULTURAL CRAFT" },
];
const pillars = [
  { n:"01", icon:"↗", title:"PROCESS", headline:"Direct-to-Importer", copy:"A clear, requirement-led path between buyers and potential Indian producers and suppliers." },
  { n:"02", icon:"✳", title:"PRODUCTS", headline:"Traceable Sourcing", copy:"Product origin, variety and relevant supply details are reviewed as part of each enquiry." },
  { n:"03", icon:"◇", title:"SAFETY", headline:"Proactive Risk Control", copy:"Specifications, samples, checks and trade responsibilities are clarified before commitment." },
];
const steps = [
  ["01","Understand","Product, variety, quantity, destination and expectations."],
  ["02","Source","Review relevant producer, processor and supplier options."],
  ["03","Evaluate","Discuss samples, specifications and applicable checks."],
  ["04","Confirm","Agree availability, documents, terms and logistics."],
];
export default function Home() {
 return <main className="brand-home">
  <SiteHeader />
  <section className="brand-hero">
   <div className="brand-hero-photo" />
   <div className="brand-hero-shade" />
   <div className="container brand-hero-content">
    <div className="brand-hero-text">
     <div className="brand-kicker">CONNECTING INDIA’S AGRICULTURAL HERITAGE WITH GLOBAL MARKETS</div>
     <h1>India’s Natural &amp; Agricultural Produce.<br/><em>Connected with Global Buyers.</em></h1>
     <p>Bringing together India’s agricultural diversity, producer communities and international market opportunities through thoughtful, transparent sourcing.</p>
     <div className="brand-hero-actions"><Link className="brand-btn gold" href="/products">Explore Products <span>↗</span></Link><Link className="brand-btn outline" href="/visit-india">Plan Your Visit to India <span>↗</span></Link></div>
    </div>
   </div>
   <div className="brand-hero-highlights"><div><b>01</b><strong>Direct-to-Importer</strong><span>Connecting India with global buyers</span></div><div><b>02</b><strong>Traceable Sourcing</strong><span>Product details reviewed per enquiry</span></div><div><b>03</b><strong>Proactive Risk Control</strong><span>Clear specifications before commitment</span></div></div>
   <div className="brand-wave" />
  </section>
  <section className="brand-products">
   <div className="container">
    <div className="brand-section-head centered"><span className="brand-eyebrow">WHAT WE SOURCE</span><h2>A Diverse Range of <em>Indian Products</em></h2><p>Explore our key sourcing categories. Availability, origin, grade and export eligibility are confirmed for each specific requirement.</p></div>
    <div className="brand-category-grid">{categories.map(c=><Link className="brand-category" href={c.href} key={c.n}><div className={"brand-category-photo "+c.cls}><span>{c.tag}</span><b>{c.n}</b></div><div className="brand-category-meta"><h3>{c.name}</h3><span>Explore ↗</span></div><p>{c.desc}</p></Link>)}</div>
    <div className="brand-center-link"><Link href="/products">Explore the full product portfolio ↗</Link></div>
   </div>
  </section>
  <section className="brand-pillars"><div className="container brand-pillars-inner"><div className="brand-pillars-intro"><span className="brand-eyebrow light">OUR STRATEGIC PILLARS</span><h2>What Makes Our<br/>Sourcing Approach<br/><em>Different?</em></h2></div>{pillars.map(p=><article className="brand-pillar" key={p.n}><span className="brand-pillar-icon">{p.icon}</span><small>{p.title}</small><h3>{p.headline}</h3><p>{p.copy}</p></article>)}</div></section>
  <section className="brand-story"><div className="container brand-story-grid">
   <article className="brand-story-card why"><div className="brand-story-image farmers" /><div className="brand-story-copy"><span className="brand-eyebrow">WHY VAAAV NATURAL</span><h2>A Direct Connection<br/>to India’s Producers</h2><p>Farmer-owned and professionally managed, VAAAV NATURAL aims to build dependable connections between producer communities and global markets.</p><Link href="/why-vaaav-natural">Why Choose VAAAV ↗</Link></div></article>
   <article className="brand-story-card process"><div className="brand-story-copy"><span className="brand-eyebrow">HOW WE WORK</span><h2>From Source<br/>to Shipment</h2><p>A structured, transparent process for international buyer enquiries.</p><Link href="/quality-sourcing">Our Process ↗</Link></div><div className="brand-process-mini">{steps.map(s=><div key={s[0]}><b>{s[0]}</b><span>{s[1]}</span></div>)}</div></article>
   <article className="brand-story-card quality"><div className="brand-story-image lab" /><div className="brand-story-copy"><span className="brand-eyebrow">QUALITY ASSURANCE</span><h2>Quality You Can Trust</h2><p>Specifications, sample evaluation, laboratory testing and documentation are considered according to product and destination requirements.</p><Link href="/quality-sourcing">Our Quality Approach ↗</Link></div></article>
   <article className="brand-story-card wellness"><div className="brand-story-copy"><span className="brand-eyebrow">INDIA’S FOOD HERITAGE</span><h2>Traditional Foods.<br/>A World of Diversity.</h2><p>Discover India’s rich range of grains, millets and agricultural produce, with product information shared responsibly.</p><Link href="/products">Explore Products ↗</Link></div><div className="brand-story-image grains" /></article>
   <article className="brand-story-card visit"><div className="brand-story-image visit-photo" /><div className="brand-story-copy"><span className="brand-eyebrow">SEE IT BEFORE YOU SHIP IT</span><h2>Visit Us in India</h2><p>Request a meeting to discuss requirements, review available samples and explore potential sourcing arrangements.</p><Link href="/contact">Plan a Discussion ↗</Link></div></article>
   <article className="brand-story-card fpcl"><div className="brand-story-copy"><span className="brand-eyebrow">OUR FPCL IDENTITY</span><h2>Farmer-Owned.<br/>Professionally Managed.</h2><p>VAAAV NATURAL Farmer Producer Company Limited works to connect farmer communities with market opportunities through a company-led approach.</p><Link href="/about">About Our Company ↗</Link></div><div className="brand-story-image landscape" /></article>
  </div></section>
  <section className="brand-journey"><div className="container brand-journey-inner"><div><span className="brand-eyebrow light">FOR INTERNATIONAL BUYERS</span><h2>Let’s Build a Direct<br/><em>Sourcing Relationship.</em></h2><p>Tell us your product requirements and destination market.</p></div><Link className="brand-btn gold" href="/contact">Send an Enquiry <span>↗</span></Link></div></section>
  <section className="brand-suppliers"><div className="container"><span className="brand-eyebrow">FOR FARMERS, FPOS & SUPPLIERS</span><h2>India’s producer communities<br/>are part of our story.</h2><p>Farmers, FPOs, processors, manufacturers and artisans may share their product and business details for consideration.</p><Link href="/farmers-suppliers">Explore Supplier Partnerships ↗</Link></div></section>
  <SiteFooter/>
  <div className="brand-legal"><div className="container"><strong>VAAAV NATURAL Farmer Producer Company Limited</strong><span>Registered Office: 5-3-221, Vidyanagar Colony, Kamareddy – 503111, Telangana, India</span><span>CIN: U01301TS2025PTC199002</span></div></div>
 </main>;
}
