import type { Metadata } from "next";
import { Leaf, Sprout, ShieldCheck, Heart } from "lucide-react";

export const metadata: Metadata = {title:"About"};

export default function About(){
 const values=[["Farm first","The farm is not hidden behind the brand. It is central to it.",Leaf],["Natural growth","Give birds time and an environment designed around natural movement.",Sprout],["Clear claims","Build trust with what we can show, not exaggerated health promises.",ShieldCheck],["Direct relationship","Customers can message, ask questions, order and coordinate farm visits.",Heart]];
 return <main><section className="page-hero"><div className="container"><span className="eyebrow gold">ABOUT COUNTRYPICKIN</span><h1>Where Taste Grows Naturally.</h1><p>A local farm brand built around country food, transparency and direct ordering.</p></div></section>
 <section className="section"><div className="container about-copy"><span className="eyebrow">OUR IDEA</span><h2>Country food deserves a better connection to the country.</h2><p>CountryPickin exists to bring farm-fresh Naatukodi and country eggs directly to customers while keeping the farm visible in the story.</p><p>We want customers to understand what they're ordering, where it comes from and how to reach us directly.</p></div></section>
 <section className="section sage"><div className="container"><div className="trust-grid">{values.map(([t,p,I]:any,i)=><article key={t}><I/><h3>{t}</h3><p>{p}</p></article>)}</div></div></section></main>
}
