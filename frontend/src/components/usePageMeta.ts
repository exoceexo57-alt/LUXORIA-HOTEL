import { useEffect } from "react";

export const usePageMeta = (title: string, description: string) => {
  useEffect(() => {
    document.title = `${title} | LUXORIA HOTEL`;
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
    document.querySelector('meta[property="og:title"]')?.setAttribute("content", `${title} | LUXORIA HOTEL`);
    document.querySelector('meta[property="og:description"]')?.setAttribute("content", description);
  }, [title, description]);
};
