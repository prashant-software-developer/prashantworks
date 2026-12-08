import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { NAME, ORIGIN, staticMeta } from "../seo-pages";

/** Search engines show about 155 characters; cut at a word and add an ellipsis (same rule as the pre-renderer). */
const clip = (t: string, n = 155) => (t.length <= n ? t : t.slice(0, t.lastIndexOf(" ", n - 1)).replace(/[,;:.\s]+$/, "") + "…");

/** Keeps the browser title, description and canonical URL in step with the page (the pre-renderer writes the same values). */
export function useTitle(title: string, description?: string) {
  const { pathname } = useLocation();
  useEffect(() => {
    const clean = pathname === "/" ? "/" : pathname.replace(/\/+$/, "");
    const m = staticMeta[clean];
    document.title = m?.title ?? (title ? (title.length > 42 ? title : `${title} · ${NAME}`) : `${NAME} · AI Prototype to Production`);
    const raw = m?.description ?? description;
    const desc = raw ? clip(raw) : raw;
    if (desc) document.querySelector('meta[name="description"]')?.setAttribute("content", desc);
    let link = document.querySelector('link[rel="canonical"]');
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", "canonical");
      document.head.appendChild(link);
    }
    link.setAttribute("href", `${ORIGIN}${clean}`);
  }, [pathname, title, description]);
}
