import type { Metadata } from "next";
import SiteImage from "@/components/SiteImage";
import { site } from "@/data/site";

export const metadata: Metadata = {title:"Our Farm"};

export default function Farm(){
 return <main><section className="page-hero"><div className="container"><span className="eyebrow gold">OUR FARM</span><h1>Where CountryPickin begins.</h1><p>A farm-first approach to country chicken and eggs.</p></div></section>
 <section className="section"><div className="container story-grid"><div className="story-media"><SiteImage src="/images/farm-1.jpg" alt="CountryPickin farm"/></div><div className="story-copy"><span className="eyebrow">THE COUNTRY WAY</span><h2>Give them space. Give them time.</h2><p>We believe the way food is raised matters. CountryPickin focuses on a free-range farm environment and patient growth rather than treating chicken like a commodity with no story behind it.</p><p>As you capture new farm photos, this page can become a transparent visual record of how CountryPickin operates.</p></div></div></section>
 <section className="section sage"><div className="container"><div className="heading"><span className="eyebrow">FARM GALLERY</span><h2>See where your food comes from.</h2></div><div className="gallery">{site.gallery.map(g=><div key={g.src}><SiteImage src={g.src} alt={g.alt}/></div>)}</div></div></section>
 </main>
}
