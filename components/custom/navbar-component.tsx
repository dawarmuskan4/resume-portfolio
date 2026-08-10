"use client";

import { useState } from "react";

import {
  Navbar,
  NavBody,
  NavItems,
  MobileNav,
  NavbarLogo,
  NavbarButton,
  MobileNavHeader,
  MobileNavToggle,
  MobileNavMenu,
} from "@/components/ui/resizable-navbar";
import Link from "next/link";
import { ThemeToggle } from "./theme-toggle";

const NavbarComponent = () => {
  const navItems = [
    {
      name: "About",
      link: "/about",
    },
    {
      name: "Projects",
      link: "/projects",
    },
    {
      name: "Contact",
      link: "/contact",
    },
  ];

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <Navbar className="mx-auto flex max-w-4xl items-center justify-between rounded-full  px-3 py-2">
      {/* Desktop Navigation */}
      <NavBody>
        <Link href="/" className="z-10">
          <p className="text-lg font-bold bg-radial from-pink-400 from-40% to-fuchsia-700 bg-clip-text text-transparent">M Dawar</p>
        </Link>


        <NavItems items={navItems} className="justify-end relative" />
        <ThemeToggle className="ml-3" />
      </NavBody>

      {/* Mobile Navigation */}
      <MobileNav>

        <MobileNavHeader className="rounded-full">
          <div className="flex items-center gap-3">
            <div className="h-10 px-2.5 min-w-10 rounded-lg border border-neutral-200 dark:border-neutral-800 relative ">
              <MobileNavToggle
                isOpen={isMobileMenuOpen}
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}

              />
            </div>
            <Link href="/">
              <h1 className="text-lg font-bold  bg-radial from-pink-400 from-40% to-fuchsia-700 bg-clip-text text-transparent">M Dawar</h1>
            </Link>
          </div>
          <ThemeToggle />




        </MobileNavHeader>

        <MobileNavMenu
          isOpen={isMobileMenuOpen}
          onClose={() => setIsMobileMenuOpen(false)}
          className="bg-white/80 dark:bg-neutral-900/80 backdrop-blur-3xl mt-3"
        >
          {navItems.map((item, idx) => (
            <Link
              key={`mobile-link-${idx}`}
              href={item.link}
              onClick={() => setIsMobileMenuOpen(false)}
              className="relative text-neutral-600 dark:text-neutral-300"
            >
              <span className="block">{item.name}</span>
            </Link>
          ))}
        </MobileNavMenu>
      </MobileNav>
    </Navbar>
  );
};

export default NavbarComponent;
