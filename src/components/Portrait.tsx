import Image from "next/image";
import { profile } from "@/data/portfolio";

export function Portrait() {
  const { src, alt } = profile.portrait;

  return (
    <figure className="portrait">
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          priority
          sizes="(max-width: 700px) 100vw, 340px"
          style={{ objectFit: "cover" }}
        />
      ) : (
        <>
          <svg className="portrait__figure" viewBox="0 0 120 120" aria-hidden="true">
            <circle cx="60" cy="44" r="22" />
            <path d="M16 120c0-26 20-44 44-44s44 18 44 44z" />
          </svg>
          <figcaption className="portrait__caption">[Your photo]</figcaption>
        </>
      )}
    </figure>
  );
}
