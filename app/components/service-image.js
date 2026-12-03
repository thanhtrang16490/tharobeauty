const widths = [400, 640, 800];

export default function ServiceImage({ service, sizes, priority = false, eager = false }) {
  const srcSet = [
    ...widths.map(width => `${service.image.replace(".webp", `-${width}.webp`)} ${width}w`),
    `${service.image} 1000w`,
  ].join(", ");

  return <img
    src={service.image}
    srcSet={srcSet}
    sizes={sizes}
    alt={service.alt}
    loading={priority || eager ? "eager" : "lazy"}
    fetchPriority={priority ? "high" : undefined}
    decoding={priority ? "auto" : "async"}
  />;
}
