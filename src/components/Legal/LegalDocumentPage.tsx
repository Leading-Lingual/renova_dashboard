"use client";

import {
  ForwardRefExoticComponent,
  SVGProps,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import Image from "next/image";
import Link from "next/link";
import logo from "@/assets/logo-white.svg";
import Footer from "@/components/Landing_page/Footer";
import { IconProps } from "@iconify-react/material-symbols/123";
import { Loader2, Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { getUserProfile } from "@/actions/user/user.query";

export interface LegalSection {
  id: string;
  title: string;
  content?: ReactNode;
  icon: ForwardRefExoticComponent<
    Omit<SVGProps<SVGSVGElement>, "viewBox" | "width" | "height" | "xmlns"> &
      IconProps
  >;
}

export default function LegalDocumentPage({
  title,
  updatedAt,
  sections,
}: {
  title: string;
  updatedAt: string;
  sections: LegalSection[];
}) {
  const [activeSection, setActiveSection] = useState(
    sections.find((section) => section.content)?.id ?? "",
  );
  const pathname = usePathname();
  const homePath = pathname === "/" ? "" : "/";
  const { data, isLoading } = useQuery(getUserProfile);
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  useEffect(() => {
    const availableSections = sections.filter((section) => section.content);
    const targets = availableSections
      .map((section) => document.getElementById(section.id))
      .filter((element): element is HTMLElement => element !== null);
    if (!targets.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActiveSection(visible[0].target.id);
      },
      {
        root: document.querySelector("[data-legal-scroll-root]"),
        rootMargin: "-120px 0px -65% 0px",
        threshold: 0,
      },
    );

    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, [sections]);

  return (
    <main
      data-legal-scroll-root
      className="flex h-full w-full flex-col overflow-auto"
    >
      <header className="text-white bg-brand-700">
        <div className="mx-auto flex w-full max-w-360 items-center justify-between px-6 pt-3 sm:px-10 lg:px-20">
          <Link href="/" aria-label="Renova home">
            <Image
              src={logo}
              alt="Renova Africa"
              className="w-24 lg:w-34.75"
              unoptimized
            />
          </Link>
          <nav
            className="hidden items-center gap-8 text-sm md:flex"
            aria-label="Main navigation"
          >
            <Link href="/#home">Home</Link>
            <Link href="/#about">About</Link>
            <Link href="/#marketplace">Recyclables</Link>
          </nav>

          <div className="md:hidden">
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              className="rounded-md p-2 text-product focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-product"
              aria-label={
                menuOpen ? "Close navigation menu" : "Open navigation menu"
              }
              aria-expanded={menuOpen}
              aria-controls="landing-mobile-menu"
            >
              {menuOpen ? (
                <X aria-hidden="true" />
              ) : (
                <Menu aria-hidden="true" />
              )}
            </button>
          </div>
          <div className="hidden md:flex md:items-center">
            {isLoading ? (
              <Loader2 className="animate-spin text-product" />
            ) : data ? (
              <Link
                href="/home"
                className="rounded-md bg-brand-500 px-3 py-2 text-sm font-medium text-white hover:bg-brand-500/10"
              >
                Dashboard
              </Link>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  href="/login"
                  className="rounded-md px-3 py-2 text-sm font-medium text-white hover:bg-white/10"
                >
                  Sign In
                </Link>
                <Link
                  href="/signup"
                  className="rounded-md bg-accent-300 px-4 py-2 text-sm font-semibold text-black-700 hover:opacity-80"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>
          {menuOpen && (
            <div
              id="landing-mobile-menu"
              className="absolute left-0 right-0 top-full z-50 flex flex-col gap-4 border-t border-black-50 bg-white px-6 py-5 shadow-lg sm:px-10 md:hidden"
            >
              <Link
                href={`${homePath}#top`}
                onClick={closeMenu}
                className="font-bold tracking-button"
              >
                Home
              </Link>
              <Link
                href={`${homePath}#about`}
                onClick={closeMenu}
                className="hover:text-product"
              >
                About
              </Link>
              <Link
                href={`${homePath}#marketplace`}
                onClick={closeMenu}
                className="hover:text-product"
              >
                Recyclables
              </Link>
              {isLoading ? (
                <Loader2
                  className="animate-spin text-product"
                  aria-label="Loading account"
                />
              ) : data ? (
                <Link
                  href="/home"
                  onClick={closeMenu}
                  className="rounded-md bg-brand-500 px-3 py-2 text-sm font-medium text-white hover:bg-brand-500/10 w-full"
                >
                  Dashboard
                </Link>
              ) : (
                <div className="flex flex-col gap-3 pt-2">
                  <Link
                    href="/login"
                    onClick={closeMenu}
                    className="rounded-md  px-3 py-2 text-sm font-medium text-white hover:bg-white/10 "
                  >
                    Login
                  </Link>
                  <Link
                    href="/signup"
                    onClick={closeMenu}
                    className="rounded-md bg-accent-300 px-3 py-2 text-sm font-medium text-white hover:opacity-80"
                  >
                    Sign Up
                  </Link>
                </div>
              )}
            </div>
          )}
        </div>
      </header>

      <section className="flex min-h-36 flex-col items-center justify-center gap-2 bg-brand-700 px-6 text-center text-white md:min-h-48">
        <h1 className="text-2xl font-bold md:text-3xl">{title}</h1>
        <p className="text-xs text-white/80">
          ◷ &nbsp;Last updated {updatedAt}
        </p>
      </section>

      <div className="mx-auto grid w-full max-w-360 flex-1 grid-cols-1 gap-8 px-6 py-8 sm:px-10 md:grid-cols-[220px_minmax(0,1fr)] lg:gap-12 lg:px-20 lg:py-12">
        <aside className="md:sticky md:top-24 md:h-fit">
          <h2 className="mb-3 text-sm font-bold text-black-700">
            Table of Content
          </h2>
          <nav
            aria-label={`${title} sections`}
            className="flex gap-2 overflow-x-auto pb-2 md:flex-col md:overflow-visible"
          >
            {sections.map((section) => {
              const Icon = section.icon;
              const isActive =
                section.id === activeSection && Boolean(section.content);
              return (
                <a
                  key={section.id}
                  href={section.content ? `#${section.id}` : "#"}
                  aria-current={isActive ? "location" : undefined}
                  onClick={() =>
                    section.content && setActiveSection(section.id)
                  }
                  className={`flex shrink-0 items-center gap-2 rounded-md px-3 py-2 text-xs transition-colors ${isActive ? "bg-brand-700 font-semibold text-white" : "text-black-500 hover:bg-black-50"}`}
                >
                  <Icon className="size-3.5 shrink-0" aria-hidden="true" />
                  {section.title}
                </a>
              );
            })}
          </nav>
        </aside>

        <article className="min-w-0 max-w-216 space-y-10 text-sm leading-6 text-black-500">
          {sections
            .filter((section) => section.content)
            .map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-28"
              >
                <h2 className="mb-4 text-lg font-bold text-black-700">
                  {section.title}
                </h2>
                <div className="space-y-4">{section.content}</div>
              </section>
            ))}
        </article>
      </div>

      <Footer />
    </main>
  );
}
