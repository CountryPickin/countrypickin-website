import { Check, MessageCircle } from "lucide-react";
import SiteImage from "./SiteImage";
import { waLink } from "@/data/site";

export default function ProductCard({product}:{product:any}) {
  return (
    <article className="product-card">
      <div className="product-image"><SiteImage src={product.image} alt={product.name}/></div>
      <div className="product-content">
        <div className="product-top">
          <div><span className="eyebrow">FARM FRESH</span><h3>{product.name}</h3></div>
          <div className="price"><strong>{product.price}</strong><small>{product.unit}</small></div>
        </div>
        <p>{product.description}</p>
        <div className="chips">{product.features.map((f:string)=><span key={f}><Check size={14}/>{f}</span>)}</div>
        <a className="btn full" href={waLink(product.whatsapp)} target="_blank" rel="noreferrer"><MessageCircle size={18}/>Order on WhatsApp</a>
      </div>
    </article>
  );
}
