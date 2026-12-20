export default function StoryFigure({ src, alt, caption, eager = false, ...rest }) {
  return (
    <figure className="case-figure story-figure figure-single" {...rest}>
      <img src={src} alt={alt} loading={eager ? undefined : 'lazy'} decoding="async" />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}
