import { useEffect, useState } from "react";
import { NIGHT_RIDE_PLACEHOLDER } from "../data/tourData";

export default function TourPhoto({ src, alt, className = "" }) {
  const [currentSrc, setCurrentSrc] = useState(src || NIGHT_RIDE_PLACEHOLDER);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const nextSrc = src || NIGHT_RIDE_PLACEHOLDER;
    if (nextSrc === currentSrc) return;
    setFading(true);
    const timer = setTimeout(() => {
      setCurrentSrc(nextSrc);
      setFading(false);
    }, 120);
    return () => clearTimeout(timer);
  }, [src, currentSrc]);

  return (
    <img
      src={currentSrc}
      alt={alt}
      className={`transition-opacity duration-300 ease-out ${fading ? "opacity-30" : "opacity-100"} ${className}`}
      onError={() => {
        if (currentSrc !== NIGHT_RIDE_PLACEHOLDER) {
          setFading(false);
          setCurrentSrc(NIGHT_RIDE_PLACEHOLDER);
        }
      }}
    />
  );
}
