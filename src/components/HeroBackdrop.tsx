import { useEffect, useRef } from "react";
import * as THREE from "three";
import WAVES from "vanta/dist/vanta.waves.min";
export default function HeroBackdrop() {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let effect: { destroy: () => void } | null = null;
    try {
      if (host.current && typeof WebGLRenderingContext !== "undefined") {
        effect = WAVES({
          el: host.current,
          THREE,
          mouseControls: true,
          touchControls: true,
          gyroControls: false,
          minHeight: 200,
          minWidth: 200,
          scale: 1,
          scaleMobile: 1,
          color: 0xd9c7b2,
          shininess: 18,
          waveHeight: 8,
          waveSpeed: 0.75,
          zoom: 0.8,
          backgroundColor: 0xf6f1e7,
        });
      }
    } catch {
      /* CSS paper texture remains as graceful fallback. */
    }
    return () => effect?.destroy();
  }, []);
  return (
    <div
      ref={host}
      aria-hidden="true"
      className="absolute inset-0 -z-0 overflow-hidden opacity-60"
    />
  );
}
