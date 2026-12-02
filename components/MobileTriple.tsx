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
      className={`relative flex items-center justify-center gap-[3%] w-full aspect-[1000/628] p-[5%] ${className}`}
    >
      {/* Backdrop inset 2% of the width on every side (3.185% of the
          1000x628 height is the same distance), so it sits closer to the
          screenshots without changing their size. */}
      <div
        aria-hidden
        className="absolute inset-x-[2%] inset-y-[3.185%] rounded-2xl bg-gradient-to-b from-slate-300 to-slate-400"
      />
      {images.map((src, index) => (
        <Image
          key={index}
          src={src}
          width={270}
          height={584}
          alt="Mobile screenshot"
          className="relative h-full w-auto rounded-[10px] md:rounded-xl shadow-[0_8px_20px_rgba(15,23,42,0.18)]"
        />
      ))}
    </div>
  );
};

export default MobileTriple;
