"use client";

import { type ReactNode, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type HeroSection3Props = {
  kicker?: string;
  title?: string;
  description?: string;
  children?: ReactNode;
};

export function HeroSection3({
  kicker = "React Three Fiber • drei • Draco-ready",
  title = "Quantum Stocks",
  description = "Selection of Stocks involved in Quantum Computing research, development, or applications.",
  children,
}: HeroSection3Props) {
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const title = titleRef.current;
    if (!title) {
      return;
    }

    const context = gsap.context(() => {
      gsap.fromTo(
        title,
        { y: 36, autoAlpha: 0, filter: "blur(8px)" },
        {
          y: 0,
          autoAlpha: 1,
          filter: "blur(0px)",
          delay: 1,
          duration: 2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: title,
            start: "top 85%",
            toggleActions: "play none none reverse",
            once: true,
          },
        },
      );
    });

    return () => context.revert();
  }, []);

  return (
    <section
      style={{
        display: "grid",
        gap: 0,
      }}
    >
      <div style={{ maxWidth: 720 }}>
        <p
          style={{
            margin: 0,
            fontSize: 12,
            fontWeight: 700,
            letterSpacing: "0.28em",
            textTransform: "uppercase",
            color: "#38bdf8",
          }}
        >
          {kicker}
        </p>
        <h1
          ref={titleRef}
          style={{
            margin: "14px 0 12px",
            fontSize: "clamp(2rem, 5vw, 3rem)",
            lineHeight: 1,
            color: "#38bdf8",
            willChange: "transform, opacity, filter",
          }}
        >
          {title}
        </h1>
        <p
          style={{
            margin: 0,
            maxWidth: 620,
            fontSize: "1.05rem",
            lineHeight: 1.7,
            color: "#cbd5e1",
          }}
        >
          {description}
        </p>
      </div>
      {children}
    </section>
  );
}
