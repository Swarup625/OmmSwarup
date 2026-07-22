"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  const links = [
    { href: "/about", label: "About" },
    { href: "/projects", label: "Projects" },
    { href: "/journey", label: "Journey" },
    { href: "/research", label: "Research" },
    { href: "/contact", label: "Contact" },
    {label: "Collaborate",href: "/collaborate",}
  ];

  return (
    <nav className="fixed top-0 left-0 z-50 w-full bg-black/30 backdrop-blur-md">

      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">

        <Link
          href="/"
          className="text-lg font-semibold tracking-wide"
        >
          Omm Swarup
        </Link>

        <div className="hidden md:flex gap-8 text-sm">

          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`transition ${
                pathname === link.href
                  ? "text-cyan-400"
                  : "text-gray-300 hover:text-white"
              }`}
            >
              {link.label}
            </Link>
          ))}

        </div>

      </div>

    </nav>
  );
}