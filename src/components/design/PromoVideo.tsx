import { useRef, useState } from "react";

export function PromoVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [active, setActive] = useState(false);

  function play() {
    setActive(true);
    requestAnimationFrame(() => {
      videoRef.current?.play().catch(() => undefined);
    });
  }

  return (
    <section className="pp-section promo-defer" aria-labelledby="promo-h">
      <h2 id="promo-h" className="pp-h2">See the calculators in motion</h2>
      <p className="pp-section-lede">The promo clip loads only when you ask for it.</p>
      {active ? (
        <video ref={videoRef} poster="/promo-poster.jpg" controls playsInline preload="none" aria-label="Profit Pathfinder feature promo">
          <source src="/promo.mp4" type="video/mp4" />
        </video>
      ) : (
        <img src="/promo-poster.jpg" alt="Still frame from the Profit Pathfinder promo video" width={1280} height={720} />
      )}
      {!active ? (
        <div className="pp-hero-actions">
          <button type="button" className="pp-btn-primary" onClick={play}>Play promo video</button>
        </div>
      ) : null}
    </section>
  );
}
