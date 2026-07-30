import Link from "next/link";
import { ArrowRight, Check, Leaf, MapPin, MessageCircle, ShieldCheck, Sprout } from "lucide-react";
import ProductCard from "@/components/ProductCard";
import SiteImage from "@/components/SiteImage";
import { site, waLink } from "@/data/site";

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="hero-media"><SiteImage src={site.hero.image} alt="CountryPickin farm"/></div>
        <div className="hero-overlay"></div>
        <div className="container hero-inner">
          <span className="hero-kicker"><Leaf size={16}/>{site.hero.eyebrow}</span>
          <h1>{site.hero.title}</h1>
          <p>{site.hero.description}</p>
          <div className="actions">
            <a className="btn btn-light" target="_blank" rel="noreferrer" href={waLink("Hi CountryPickin! I want to order farm-fresh products. Please share today's availability.")}>
              <MessageCircle size={19}/>Order on WhatsApp
            </a>
            <Link className="btn btn-outline-light" href="/products">Explore products <ArrowRight size={18}/></Link>
          </div>
          <div className="hero-proof"><span><Check/>Free Range</span><span><Check/>Slow Grown</span><span><Check/>Farm Direct</span></div>
        </div>
      </section>

      <section className="strip">
        <div className="container strip-grid">
          <div><Leaf/><span><strong>Free Range</strong><small>Space to move & forage</small></span></div>
          <div><Sprout/><span><strong>Naturally Fed</strong><small>Farm-led feeding</small></span></div>
          <div><ShieldCheck/><span><strong>No Growth Shortcuts</strong><small>Patient natural growth</small></span></div>
          <div><MapPin/><span><strong>Farm Direct</strong><small>Know your source</small></span></div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="heading"><span className="eyebrow">WHAT WE RAISE</span><h2>Fresh from CountryPickin.</h2><p>Two core farm products. No complicated catalogue.</p></div>
          <div className="product-grid">{site.products.map(p=><ProductCard key={p.slug} product={p}/>)}</div>
        </div>
      </section>

      <section className="section sage">
        <div className="container story-grid">
          <div className="story-media"><SiteImage src="/images/farm-1.jpg" alt="CountryPickin farm"/></div>
          <div className="story-copy">
            <span className="eyebrow">NOT JUST ANOTHER CHICKEN SHOP</span>
            <h2>The farm is part of the product.</h2>
            <p>CountryPickin is built around a simple idea: if you're buying country chicken, you should know more about where it came from.</p>
            <p>Our focus is free-range farming, patient growth, fresh preparation and a direct relationship with customers.</p>
            <Link className="text-link" href="/our-farm">See our farm story <ArrowRight size={18}/></Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="heading"><span className="eyebrow">WHY COUNTRYPICKIN</span><h2>Fewer shortcuts. More connection.</h2></div>
          <div className="trust-grid">{site.trust.map((x,i)=><article key={x.title}><span>0{i+1}</span><h3>{x.title}</h3><p>{x.text}</p></article>)}</div>
        </div>
      </section>

      <section className="section dark">
        <div className="container delivery-home">
          <div><span className="eyebrow gold">DELIVERY & FARM VISITS</span><h2>Closer than you think.</h2><p>We're based around Pocharam / Ibrahimpatnam and serve selected nearby and Hyderabad-side areas.</p>
            <Link className="btn btn-light" href="/contact"><MapPin size={18}/>Check delivery</Link>
          </div>
          <div className="area-cloud">{site.deliveryAreas.map(a=><span key={a}>{a}</span>)}</div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="heading"><span className="eyebrow">FROM THE FARM</span><h2>Your photos belong here.</h2><p>Replace these placeholders with current CountryPickin photos whenever you want.</p></div>
          <div className="gallery">{site.gallery.map(g=><div key={g.src}><SiteImage src={g.src} alt={g.alt}/></div>)}</div>
        </div>
      </section>

      <section className="final-cta">
        <div className="container final-inner"><div><span className="eyebrow gold">TODAY'S FARM STOCK</span><h2>Ready for real country taste?</h2><p>Message us for current availability and delivery.</p></div>
        <a className="btn btn-light" href={waLink("Hi CountryPickin! Please share today's Naatukodi and Country Eggs availability.")} target="_blank" rel="noreferrer"><MessageCircle/>Check today's stock</a></div>
      </section>
    </main>
  );
}
