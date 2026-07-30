"use client";

import { useState } from "react";
import { MapPin, MessageCircle, Phone } from "lucide-react";
import { site, waLink } from "@/data/site";

export default function Contact(){
 const [product,setProduct]=useState("Fresh Naatukodi Meat");
 const [qty,setQty]=useState("");
 const [area,setArea]=useState("");
 const message=`Hi CountryPickin! I would like to order ${product}.${qty ? ` Quantity: ${qty}.` : ""}${area ? ` Delivery area: ${area}.` : ""} Please confirm availability and final order details.`;

 return <main><section className="page-hero"><div className="container"><span className="eyebrow gold">ORDER / CONTACT</span><h1>Tell us what you need.</h1><p>Build your enquiry here, then continue on WhatsApp.</p></div></section>
 <section className="section"><div className="container contact-grid"><div className="order-card"><h2>Start an order</h2><label>Product<select value={product} onChange={e=>setProduct(e.target.value)}>{site.products.map(p=><option key={p.slug}>{p.name}</option>)}</select></label><label>Quantity<input value={qty} onChange={e=>setQty(e.target.value)} placeholder="Example: 2 kg or 2 trays"/></label><label>Delivery area<input value={area} onChange={e=>setArea(e.target.value)} placeholder="Your area / pincode"/></label><a className="btn full" target="_blank" rel="noreferrer" href={waLink(message)}><MessageCircle/>Continue on WhatsApp</a></div>
 <div className="contact-info"><span className="eyebrow">COUNTRYPICKIN</span><h2>Direct from the farm.</h2><p>For stock, delivery, farm visits or general questions, contact us directly.</p><a href={`tel:+${site.contact.phoneWhatsApp}`}><Phone/>{site.contact.phoneDisplay}</a><a target="_blank" rel="noreferrer" href={waLink("Hi CountryPickin! I have a question.")}><MessageCircle/>WhatsApp CountryPickin</a><span><MapPin/>{site.location.description}</span><h3>Common delivery areas</h3><div className="area-cloud light-cloud">{site.deliveryAreas.map(a=><span key={a}>{a}</span>)}</div></div></div></section>
 <section className="section sage"><div className="container faq"><div><span className="eyebrow">FAQ</span><h2>Before you order.</h2></div><div>{site.faq.map(x=><details key={x.q}><summary>{x.q}</summary><p>{x.a}</p></details>)}</div></div></section>
 </main>
}
