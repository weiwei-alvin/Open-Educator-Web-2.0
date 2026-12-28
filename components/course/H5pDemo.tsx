"use client";

/**
 * A self-made H5P interactive, played by h5p-standalone (MIT).
 * Content source lives in assets/h5p/oew-demo; the build copies it and
 * the player frame into public/. No H5P server, no account, no fee.
 */
import { useEffect, useRef } from "react";

export function H5pDemo() {
  const host = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;
    import("h5p-standalone").then((standalone) => {
      const { H5P } = standalone.default;
      if (cancelled || !host.current) return;
      new H5P(host.current, {
        h5pJsonPath: "/h5p/oew-demo",
        frameJs: "/h5p-player/frame.bundle.js",
        frameCss: "/h5p-player/styles/h5p.css",
      });
    });
    return () => {
      cancelled = true;
    };
  }, []);

  return <div ref={host} />;
}
