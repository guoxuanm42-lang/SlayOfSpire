"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { personalities } from "@/data/personalities";

interface Props {
  type?: string;
  image?: string;
  className?: string;
  size?: number;
}

const DEFAULT_IMAGE = "SUDO.png";
const imageByCode = new Map(personalities.map((p) => [p.code, p.image]));

function normalizeImage(image: string): string {
  return image.replace(/^\/+/, "");
}

function resolveImage(type?: string, image?: string): string {
  if (image && image.trim()) return normalizeImage(image.trim());
  if (type && imageByCode.has(type)) return normalizeImage(imageByCode.get(type)!);
  return DEFAULT_IMAGE;
}

export default function CharacterSVG({ type, image, className = "", size = 200 }: Props) {
  const resolvedImage = useMemo(() => resolveImage(type, image), [type, image]);
  const defaultSrc = `/characters/${DEFAULT_IMAGE}`;
  const [src, setSrc] = useState(`/characters/${resolvedImage}`);

  useEffect(() => {
    setSrc(`/characters/${resolvedImage}`);
  }, [resolvedImage]);

  return (
    <Image
      src={src}
      alt={type ?? "character"}
      width={size}
      height={size}
      className={`object-contain ${className}`}
      style={{ width: size, height: size }}
      priority={size >= 150}
      onError={() => {
        if (src !== defaultSrc) {
          setSrc(defaultSrc);
        }
      }}
    />
  );
}
