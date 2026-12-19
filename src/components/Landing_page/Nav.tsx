"use client";

import Image from "next/image";
import Link from "next/link";
import logo from "@/assets/logo.svg";
import LandingPageButton from "./LandingPageButton";
import { useQuery } from "@tanstack/react-query";
import { getUserProfile } from "@/actions/user/user.query";
import { Loader2, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

export default function Nav() {
  const pathname = usePathname();
  const homePath = pathname === "/" ? "" : "/";
  const { data, isLoading } = useQuery(getUserProfile);
  const [menuOpen, setMenuOpen] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    const scrollContainer = headerRef.current?.closest("main");
    if (!scrollContainer) return;

    const updateShadow = () => setHasScrolled(scrollContainer.scrollTop > 0);
    updateShadow();
    scrollContainer.addEventListener("scroll", updateShadow, { passive: true });

    return () => scrollContainer.removeEventListener("scroll", updateShadow);
  }, []);

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-50 bg-white transition-shadow ${hasScrolled ? "shadow-md" : "shadow-none"}`}
    >
      <div className="relative mx-auto w-full max-w-360 px-6 py-2.5 sm:px-10 lg:px-20">
        <nav className="flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2"
            aria-label="Renova home"
          >
            <Image
              src={logo}
              alt=""
              className="w-20 lg:w-34.75"
              unoptimized
            />
          </Link>
          <div className="hidden items-center gap-10 text-base leading-6 md:flex">
            <Link href={`${homePath}#home`} className="font-bold tracking-button">
              Home
            </Link>
            <Link href={`${homePath}#about`} className="hover:text-product">
              About
            </Link>
            <Link href={`${homePath}#marketplace`} className="hover:text-product">
              Recyclables
            </Link>
          </div>
          <div className="md:hidden">
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              className="rounded-md p-2 text-product focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-product"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              aria-controls="landing-mobile-menu"
            >
              {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            </button>
          </div>
          <div className="hidden md:flex md:items-center">
          {isLoading ? <Loader2 className="animate-spin text-product"/> : data ? (
            <LandingPageButton href="/home" size="compact">
              Dashboard
            </LandingPageButton>
          ) : (
            <div className="flex items-center gap-2 md:gap-4 ">
              <LandingPageButton variant="ghost" href="/login" size="compact">
                Login
              </LandingPageButton>
              <LandingPageButton href="/signup" size="compact">
                Sign Up
              </LandingPageButton>
            </div>
          )}
          </div>
        </nav>
        {menuOpen && (
          <div id="landing-mobile-menu" className="absolute left-0 right-0 top-full z-50 flex flex-col gap-4 border-t border-black-50 bg-white px-6 py-5 shadow-lg sm:px-10 md:hidden">
            <Link href={`${homePath}#top`} onClick={closeMenu} className="font-bold tracking-button">
              Home
            </Link>
            <Link href={`${homePath}#about`} onClick={closeMenu} className="hover:text-product">
              About
            </Link>
            <Link href={`${homePath}#marketplace`} onClick={closeMenu} className="hover:text-product">
              Recyclables
            </Link>
            {isLoading ? (
              <Loader2 className="animate-spin text-product" aria-label="Loading account" />
            ) : data ? (
              <LandingPageButton href="/home" size="compact" onClick={closeMenu} className="w-full">
                Dashboard
              </LandingPageButton>
            ) : (
              <div className="flex flex-col gap-3 pt-2">
                <LandingPageButton variant="ghost" href="/login" size="compact" onClick={closeMenu} className="w-full">
                  Login
                </LandingPageButton>
                <LandingPageButton href="/signup" size="compact" onClick={closeMenu} className="w-full">
                  Sign Up
                </LandingPageButton>
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  );
}
