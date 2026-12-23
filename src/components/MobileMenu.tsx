"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** Native <details> menu (opens without JS) that closes on link tap, outside tap and Escape. */
export function MobileMenu({ label, children }: { label: string; children: ReactNode }) {
  const ref = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const close = () => ref.current?.removeAttribute("open");
    const onClick = (e: MouseEvent) => {
      const menu = ref.current;
      const target = e.target as Element;
      if (!menu?.open) return;
      if (!menu.contains(target) || target.closest("a")) close();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || !ref.current?.open) return;
      close();
      ref.current.querySelector("summary")?.focus();
    };
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <details ref={ref} className="group relative lg:hidden">
      <summary className="flex h-10 cursor-pointer list-none items-center rounded-full border border-line px-4 text-sm font-medium marker:hidden [&::-webkit-details-marker]:hidden">
        {label}
      </summary>
      {children}
    </details>
  );
}
