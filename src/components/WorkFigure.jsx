export default function WorkFigure({ src, alt, caption, ...rest }) {
  return (
    <figure className="case-figure" {...rest}>
      <img src={src} alt={alt} loading="lazy" decoding="async" />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
