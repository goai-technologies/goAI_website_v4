import { useCallback, useEffect, useState } from "react";
import { useReducedMotion } from "./useReducedMotion";

function usePrefersHover() {
  const [prefersHover, setPrefersHover] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    setPrefersHover(mq.matches);
    const handler = (e: MediaQueryListEvent) => setPrefersHover(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  return prefersHover;
}

export function useCardReveal() {
  const [expanded, setExpanded] = useState<number | null>(null);
  const prefersHover = usePrefersHover();
  const reducedMotion = useReducedMotion();

  const collapse = useCallback(() => setExpanded(null), []);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") collapse();
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [collapse]);

  const handleMouseEnter = useCallback(
    (index: number) => {
      if (prefersHover) setExpanded(index);
    },
    [prefersHover],
  );

  const handleMouseLeave = useCallback(
    (index: number) => {
      if (prefersHover) setExpanded((prev) => (prev === index ? null : prev));
    },
    [prefersHover],
  );

  const handleClick = useCallback(
    (index: number) => {
      if (!prefersHover) {
        setExpanded((prev) => (prev === index ? null : index));
      }
    },
    [prefersHover],
  );

  const handleKeyDown = useCallback((e: React.KeyboardEvent, index: number) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setExpanded((prev) => (prev === index ? null : index));
    }
  }, []);

  const handleFocus = useCallback(
    (index: number) => {
      if (!prefersHover) return;
      setExpanded(index);
    },
    [prefersHover],
  );

  const handleBlur = useCallback(
    (index: number, e: React.FocusEvent) => {
      if (!prefersHover) return;
      if (!e.currentTarget.contains(e.relatedTarget as Node)) {
        setExpanded((prev) => (prev === index ? null : prev));
      }
    },
    [prefersHover],
  );

  return {
    expanded,
    prefersHover,
    reducedMotion,
    handleMouseEnter,
    handleMouseLeave,
    handleClick,
    handleKeyDown,
    handleFocus,
    handleBlur,
  };
}
