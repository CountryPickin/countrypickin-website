import Image from "next/image";
import Link from "next/link";
import { Instagram, MapPin, MessageCircle, Phone } from "lucide-react";
import { site, waLink } from "@/data/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Image src={site.brand.logo} alt="CountryPickin" width={220} height={110} className="footer-logo"/>
          <p>Farm-fresh Naatukodi and country eggs, directly from CountryPickin.</p>
        </div>
        <div>
          <h4>Explore</h4>
          <Link href="/products">Products</Link>
          <Link href="/our-farm">Our Farm</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
        </div>
        <div>
          <h4>Reach us</h4>
          <a href={`tel:+${site.contact.phoneWhatsApp}`}><Phone size={16}/>{site.contact.phoneDisplay}</a>
          <a href={waLink("Hi CountryPickin! I have a question.")} target="_blank" rel="noreferrer"><MessageCircle size={16}/>WhatsApp</a>
          <a href={site.contact.instagram} target="_blank" rel="noreferrer"><Instagram size={16}/>@countrypickin</a>
          <span><MapPin size={16}/>{site.location.short}</span>
        </div>
      </div>
      <div className="container footer-bottom">© {new Date().getFullYear()} CountryPickin. All rights reserved.</div>
    </footer>
  );
}
