import { useEffect } from "react";

export function usePageMeta(title: string, description: string, restore?: { title: string; description: string }) {
  useEffect(() => {
    const previousTitle = document.title;
    const meta = document.querySelector('meta[name="description"]');
    const previousDescription = meta?.getAttribute("content") ?? "";

    document.title = title;
    meta?.setAttribute("content", description);

    return () => {
      document.title = restore?.title ?? previousTitle;
      meta?.setAttribute("content", restore?.description ?? previousDescription);
    };
  }, [title, description, restore?.title, restore?.description]);
}
