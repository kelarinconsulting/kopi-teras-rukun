import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

type Props = {
  text: string;
  as?: "h1" | "h2" | "h3";
  className?: string;
  once?: boolean;
};
export default function SplitWordReveal({
  text,
  as = "h2",
  className = "",
  once = true,
}: Props) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelectorAll(".split-word-inner"),
        { y: "100%" },
        {
          y: "0%",
          duration: 0.85,
          ease: "power3.out",
          stagger: 0.04,
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            toggleActions: once
              ? "play none none none"
              : "play none none reverse",
          },
        },
      );
    }, el);
    return () => ctx.revert();
  }, [text, once]);
  const Tag = as;
  return (
    <Tag
      ref={ref as React.RefObject<HTMLHeadingElement>}
      className={className}
      aria-label={text}
    >
      {text.split(" ").map((word, i) => (
        <span
          key={`${word}-${i}`}
          className="inline-block overflow-hidden align-bottom pb-[.08em] mr-[.22em]"
        >
          <span className="split-word-inner inline-block">{word}</span>
        </span>
      ))}
    </Tag>
  );
}
