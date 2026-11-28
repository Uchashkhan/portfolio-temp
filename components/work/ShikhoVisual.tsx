import Image from "next/image";
import type { ShikhoFigure } from "@/data/shikho-case-study";
import { shikhoImages } from "@/data/shikho-images";
import styles from "./ShikhoCaseStudy.module.css";

export function Visual({ item, priority = false, sizes = "(max-width: 620px) calc(100vw - 4rem), (max-width: 1000px) 40vw, 360px" }: { item: ShikhoFigure; priority?: boolean; sizes?: string }) {
  const [key, label, description] = item;
  const image = shikhoImages[key];

  return (
    <figure className={styles.figure}>
      <div className={styles.image}>
        <Image
          src={`/projects/shikho-case/study/${key}.webp`}
          alt={`Shikho design showing ${label.toLowerCase()}`}
          width={image[0]}
          height={image[1]}
          preload={priority}
          sizes={sizes}
        />
      </div>
      <figcaption>
        <strong>{label}</strong>
        {description && <p>{description}</p>}
      </figcaption>
    </figure>
  );
}
