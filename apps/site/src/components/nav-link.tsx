"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ReactNode } from "react";

type Props = { href: string; children: ReactNode };

export function NavLink({ href, children }: Props) {
  const pathname = usePathname();
  const active = pathname === href || pathname.startsWith(`${href}/`);

  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`border-b-3 py-1 font-bold hover:border-ink ${active ? "border-ink" : "border-transparent"}`}
    >
      {children}
    </Link>
  );
}
