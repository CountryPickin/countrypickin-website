import { MessageCircle } from "lucide-react";
import { waLink } from "@/data/site";

export default function WhatsAppFloat() {
  return (
    <a className="wa-float" target="_blank" rel="noreferrer"
      href={waLink("Hi CountryPickin! I would like to place an order.")} aria-label="Order on WhatsApp">
      <MessageCircle/><span>Order on WhatsApp</span>
    </a>
  );
}
