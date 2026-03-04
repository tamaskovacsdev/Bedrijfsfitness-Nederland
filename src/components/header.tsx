"use client";

import Image from "next/image";

const navItems = [
  { label: "Sport Venues", active: true },
  { label: "About us", active: false },
  { label: "Sign-up", active: false },
];

export function Header() {
  return (
    <header className="bg-white px-4 sm:px-6 py-4 flex items-center gap-4 sm:gap-10">
      <Image
        src="/logo.jpg"
        alt="Bedrijfsfitness Nederland"
        width={134}
        height={27}
        className="shrink-0"
        priority
      />

      <nav className="flex items-center gap-4 sm:gap-8">
        {navItems.map((item) => (
          <a
            key={item.label}
            href="#"
            className="relative text-sm sm:text-lg font-bold leading-none transition-colors text-[#333] hover:text-accent"
          >
            {item.label}
            {item.active && (
              <span className="absolute left-1/2 -translate-x-1/2 -bottom-3 w-[36px] h-0 border-b-[5px] border-[#009DDA]" />
            )}
          </a>
        ))}
      </nav>
    </header>
  );
}
