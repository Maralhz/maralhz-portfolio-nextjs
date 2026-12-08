"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { LuDownload, LuMenu, LuX } from "react-icons/lu";
import { LinkButton } from "../ui/LinkButton";
import { Logo } from "./Logo";
import { MobileNav } from "./MobileNav";
import { navLinks } from "./constants/constants";

export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [navOpen, setNavOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);
    //return a clean up
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full 
  transition-all duration-300 z-60 ${scrolled ? "backdrop-blur-xl" : "bg-transparent"}`}
      >
        <div
          className="w-[95%] lg:w-[90%] mx-auto h-16 flex 
      items-center justify-between"
        >
          {/* -------LOGO--------  */}
          <Logo />
          {/* -------DESKTOP NAV -------*/}
          <ul
            className="hidden lg:flex items-center gap-1 py-2.5 px-1 rounded-full
         bg-surface/60 backdrop-blur-xl border border-border"
          >
            {navLinks.map((link, index) => (
              <li
                key={index}
                className="px-4 py-2 rounded-full text-sm font-medium text-text 
              transition-all duration-300 hover:text-primary hover:bg-surface"
              >
                <Link href={link.href} className="text-text hover:text-primary transition-colors duration-300">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="hidden lg:block">
            <LinkButton
              text="Download CV"
              download
              href="/documents/cv.pdf"
              iconPosition="left"
              icon={LuDownload}
              variant="outline"
              rounded
            />
          </div>
          <button
            onClick={() => setNavOpen(!navOpen)}
            className="z-50 lg:hidden
          w-10 h-10 rounded-lg
          flex items-center justify-center
          border border-border text-text
          bg-surface/60
          hover:border-primary hover:text-primary
          transition" //TODO
          >
            {navOpen ? <LuX size={22} /> : <LuMenu size={22} />}
          </button>
        </div>
      </nav>
      <MobileNav navOpen={navOpen} />
    </>
  );
};
