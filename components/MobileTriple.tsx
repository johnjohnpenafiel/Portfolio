import React from "react";

import Image from "next/image";

interface MobileTripleProps {
  images: string[];
  className?: string;
}

// Three phone screenshots on a shared backdrop, framed to the same
// 1000x628 proportion as the single-image project covers.
const MobileTriple = ({ images, className = "" }: MobileTripleProps) => {
  return (
    <div
      className={`flex items-center justify-center gap-[3%] w-full aspect-[1000/628] p-[5%] rounded-2xl bg-gradient-to-b from-slate-300 to-slate-400 ${className}`}
    >
      {images.map((src, index) => (
        <Image
          key={index}
          src={src}
          width={270}
          height={584}
          alt="Mobile screenshot"
          className="h-full w-auto rounded-[10px] md:rounded-xl shadow-[0_8px_20px_rgba(15,23,42,0.18)]"
        />
      ))}
    </div>
  );
};

export default MobileTriple;
