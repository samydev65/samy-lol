"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import ThemeSwitcher from "./ThemeSwitcher";

export const PAGES = [
  ["/", "Home"],
  ["/projects", "Projects"],
  ["/videos", "Videos"],
  ["/blog", "Blog"],
  ["/about", "About"],
  ["/contact", "Contact"],
];

// The toolbar under the address bar, styled like an old browser's button row.
export default function Nav() {
  const path = usePathname();
  return (
    <nav className="navbar" aria-label="Main">
      {PAGES.map(([href, label]) => (
        <Link key={href} href={href} className={`nav-link ${path === href ? "current" : ""}`}>{label}</Link>
      ))}
      <ThemeSwitcher />
    </nav>
  );
}
