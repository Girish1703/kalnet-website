"use client";

import { useEffect, useRef } from "react";

export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let mouseX = 0;
    let mouseY = 0;

    let ringX = 0;
    let ringY = 0;

    const moveMouse = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (dot.current) {
        dot.current.style.left = mouseX + "px";
        dot.current.style.top = mouseY + "px";
      }
    };

    const animate = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;

      if (ring.current) {
        ring.current.style.left = ringX + "px";
        ring.current.style.top = ringY + "px";
      }

      requestAnimationFrame(animate);
    };

    animate();

    window.addEventListener("mousemove", moveMouse);

    const hoverItems = document.querySelectorAll(
      "a,button,input,textarea,select,[role='button']"
    );

    hoverItems.forEach((item) => {
      item.addEventListener("mouseenter", () => {
        ring.current?.classList.add("cursor-hover");
      });

      item.addEventListener("mouseleave", () => {
        ring.current?.classList.remove("cursor-hover");
      });
    });

    const click = () => {
      ring.current?.classList.add("cursor-click");

      setTimeout(() => {
        ring.current?.classList.remove("cursor-click");
      }, 250);
    };

    window.addEventListener("mousedown", click);

    return () => {
      window.removeEventListener("mousemove", moveMouse);
      window.removeEventListener("mousedown", click);
    };
  }, []);

  return (
    <>
      <div ref={ring} className="cursor-ring" />
      <div ref={dot} className="cursor-dot" />
    </>
  );
}