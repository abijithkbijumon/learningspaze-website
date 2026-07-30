"use client";

import Image from "next/image";
import { useLayoutEffect, useRef, useState } from "react";

const IMAGE_WIDTH = 854;
const IMAGE_HEIGHT = 138;

export default function SuccessHighlight() {
  const textRef = useRef<HTMLSpanElement>(null);
  const [width, setWidth] = useState(0);

  useLayoutEffect(() => {
    const el = textRef.current;
    if (!el) return;

    const update = () => setWidth(el.offsetWidth);
    update();

    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const height = width * (IMAGE_HEIGHT / IMAGE_WIDTH);
  const pullUp = height * 0.45;

  return (
    <span
      className="relative inline-block"
      style={{ paddingBottom: height - pullUp || undefined }}
    >
      <span ref={textRef}>Success....</span>
      {width > 0 && (
        <Image
          src="/stroke.png"
          alt="Child learning success illustration"
          width={IMAGE_WIDTH}
          height={IMAGE_HEIGHT}
          className="absolute bottom-0 left-0 object-contain"
          style={{ width, height }}
          priority
        />
      )}
    </span>
  );
}
