import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

export const metadata: Metadata = {
  metadataBase: new URL("https://countrypickin.com"),
  title: { default: "CountryPickin | Farm Fresh Naatukodi & Country Eggs", template: "%s | CountryPickin" },
  description: "Free-range Naatukodi and farm-fresh country eggs. Order directly from CountryPickin on WhatsApp.",
};

export default function RootLayout({children}:{children:React.ReactNode}) {
  return <html lang="en"><body><Header/>{children}<Footer/><WhatsAppFloat/></body></html>;
}
