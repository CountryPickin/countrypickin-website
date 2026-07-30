"use client";

import Image from "next/image";
import { useState } from "react";
import { ImageIcon } from "lucide-react";

export default function SiteImage({src, alt, className=""}:{src:string;alt:string;className?:string}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className={`image-placeholder ${className}`}>
        <ImageIcon size={34}/>
        <strong>Add your photo</strong>
        <small>{src.replace("/images/","public/images/")}</small>
      </div>
    );
  }

  return <Image src={src} alt={alt} fill className={`cover ${className}`} onError={() => setFailed(true)} sizes="(max-width: 768px) 100vw, 50vw"/>;
}
