"use client";
import Image from 'next/image';
import { useState } from 'react';

export default function AvatarImage({ src, alt, fallback = 'https://i.pravatar.cc/800', ...props }) {
  const [imgSrc, setImgSrc] = useState(src);
  return (
    <Image
      src={imgSrc}
      alt={alt}
      onError={() => setImgSrc(fallback)}
      {...props}
    />
  );
}