import type { Metadata } from "next";
import ProductCard from "@/components/ProductCard";
import { site } from "@/data/site";

export const metadata: Metadata = {title:"Products",description:"Fresh Naatukodi meat and country eggs from CountryPickin."};

export default function Products(){
  return <main><section className="page-hero"><div className="container"><span className="eyebrow gold">OUR PRODUCTS</span><h1>Farm food, kept simple.</h1><p>Check current availability and order directly through WhatsApp.</p></div></section>
  <section className="section"><div className="container"><div className="product-grid">{site.products.map(p=><ProductCard key={p.slug} product={p}/>)}</div>
  <div className="note-box"><strong>Why WhatsApp ordering?</strong><p>Farm stock changes. Direct confirmation means you get the latest availability, preparation and delivery information instead of stale website inventory.</p></div>
  </div></section></main>
}
