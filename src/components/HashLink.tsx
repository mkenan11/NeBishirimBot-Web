"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps, MouseEvent } from "react";

/**
 * Landing-dəki bölmə linkləri ("/#nece-isleyir"). Artıq ana səhifədəyiksə, bölməyə yumşaq scroll edir.
 * Smooth scroll yalnız bu kliklər üçündür: bütün səhifəyə `scroll-behavior: smooth` vermirik ki,
 * klaviatura fokusu və proqram scroll-u gecikməsin.
 */
export function HashLink({ href, onClick, ...props }: ComponentProps<typeof Link> & { href: string }) {
  const pathname = usePathname();

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event);
    if (event.defaultPrevented || pathname !== "/" || !href.startsWith("/#")) return;
    const target = document.getElementById(href.slice(2));
    if (!target) return;
    event.preventDefault();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    history.pushState(null, "", href.slice(1));
  }

  return <Link href={href} onClick={handleClick} {...props} />;
}
