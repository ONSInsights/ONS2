export function PhoneFrame({ src, alt, caption }) {
  return (
    <figure className="device-frame phone-frame">
      <span className="device-bezel">
        <span className="device-screen">
          <img src={src} alt={alt} loading="lazy" decoding="async" />
        </span>
      </span>
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  );
}

export function LaptopFrame({ src, alt, caption }) {
  return (
    <figure className="device-frame laptop-frame">
      <span className="device-bezel">
        <span className="device-screen">
          <img src={src} alt={alt} loading="lazy" decoding="async" />
        </span>
        <span className="laptop-base" aria-hidden="true" />
      </span>
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  );
}
