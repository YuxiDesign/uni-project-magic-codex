'use client';

import Link from 'next/link';

export default function PromoCard({
  href,
  imageSrc,
  label,
  className = '',
  aspect = 'aspect-[16/10]',
}) {
  return (
    <Link href={href} className={`group relative block border border-[#47D5A3] ${aspect} overflow-hidden ${className}`} >

      <img src={imageSrc} alt="" className="absolute inset-0 h-full w-full object-cover" />

      <div className=" absolute inset-0 bg-black/0 transition-colors duration-300 group-hover:bg-black/45" />
      <div className=" absolute inset-0 grid place-items-center opacity-0 group-hover:opacity-100 transition-opacity duration-300  ">
        <span className="font-rosarivo text-[#47D5A3] text-lg md:text-xl drop-shadow-[0_0_4px_#47D5A3] "> {label} </span>
      </div>
    </Link>
  );
}
