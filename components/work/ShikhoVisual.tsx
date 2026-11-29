import type { CSSProperties } from "react";
import Image from "next/image";
import type { ShikhoFigure } from "@/data/shikho-case-study";
import { shikhoImages } from "@/data/shikho-images";
import styles from "./ShikhoCaseStudy.module.css";

export function Visual({
  item,
  priority = false,
  sizes = "(max-width: 560px) 90vw, (max-width: 1000px) 42vw, 400px",
  crop,
  caption = true,
}: {
  item: ShikhoFigure;
  priority?: boolean;
  sizes?: string;
  crop?: readonly [top: number, height: number, left?: number, width?: number];
  caption?: boolean;
}) {
  const [key, label, description] = item;
  const [width, height] = shikhoImages[key];
  const [top, cropHeight, left = 0, cropWidth = width] = crop ?? [0, height];
  const cropStyle = crop ? {
    aspectRatio: `${cropWidth} / ${cropHeight}`,
    "--crop-image-width": `${width / cropWidth * 100}%`,
    "--crop-top": `${-top / cropWidth * 100}%`,
    "--crop-left": `${-left / cropWidth * 100}%`,
  } as CSSProperties : undefined;

  return (
    <figure className={styles.figure}>
      <div className={styles.image} data-cropped={crop ? true : undefined} style={cropStyle}>
        <Image
          src={`/projects/shikho-case/study/${key}.webp`}
          alt={`Shikho design showing ${label.toLowerCase()}`}
          width={width}
          height={height}
          preload={priority}
          sizes={sizes}
        />
      </div>
      {caption && (
        <figcaption>
          <strong>{label}</strong>
          {description && <p>{description}</p>}
        </figcaption>
      )}
    </figure>
  );
}
