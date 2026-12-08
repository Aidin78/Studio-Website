"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { Container } from "@/components/container";
import { StudioLogo } from "@/components/studio-logo";
import { Magnetic } from "@/components/ui/magnetic";
import { RollText } from "@/components/ui/roll-text";
import { site } from "@/content/site";

const ease = [0.22, 1, 0.36, 1] as const;

const bar = {
  shown: { transition: { staggerChildren: 0.05, delayChildren: 0.04 } },
};

const item = {
  shown: {
    y: "0%",
    opacity: 1,
    filter: "blur(0px)",
    transition: { duration: 0.8, ease },
  },
};

const fadeItem = {
  shown: { opacity: 1, transition: { duration: 0.3 } },
};

/** Which theme sits under the header: sections opt in with data-header. */
function themeUnderHeader(): "dark" | "light" {
  const probe = 40;
  const sections = document.querySelectorAll<HTMLElement>("[data-header]");
  for (const section of sections) {
    const rect = section.getBoundingClientRect();
    if (rect.top <= probe && rect.bottom > probe) {
      return section.dataset.header === "dark" ? "dark" : "light";
    }
  }
  return "light";
}

/** The nav link whose section currently fills the upper part of the screen. */
function sectionInView(pathname: string): string | null {
  const line = window.innerHeight * 0.4;
  let current: string | null = null;
  for (const item of site.nav) {
    if (item.href === "/work" && pathname.startsWith("/work")) {
      current = item.href;
      continue;
    }
    const sectionId = item.href === "/work" ? "work" : item.href.startsWith("#") ? item.href.slice(1) : undefined;
    const section = sectionId ? document.getElementById(sectionId) : null;
    if (section && section.getBoundingClientRect().top <= line) {
      current = item.href;
    }
  }
  return current;
}

export function SiteHeader() {
  const reduce = useReducedMotion();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(pathname === "/");
  const [active, setActive] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [tucked, setTucked] = useState(false);
  const menuRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const onHome = pathname === "/";

  const closeMenu = useCallback(() => {
    setOpen(false);
    requestAnimationFrame(() => menuButtonRef.current?.focus({ preventScroll: true }));
  }, []);

  useEffect(() => {
    let frame = 0;
    let lastY = window.scrollY;
    // Distance travelled in one direction before the bar reacts, so small
    // trackpad jitters don't make it flicker.
    let travel = 0;

    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const delta = y - lastY;
      lastY = y;
      travel = Math.sign(delta) === Math.sign(travel) ? travel + delta : delta;
      setScrolled(y > 24);
      if (y < 160) setTucked(false);
      else if (travel > 48) setTucked(true);
      else if (travel < -24) setTucked(false);
      setDark(themeUnderHeader() === "dark");
      setActive(sectionInView(pathname));
    };

    const onScroll = () => {
      if (!frame) {
        frame = requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, [pathname]);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 768px)");
    const onChange = () => media.matches && closeMenu();
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, [closeMenu]);

  useEffect(() => {
    if (!open) return;
    const menu = menuRef.current;
    const focusable = () =>
      menu?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
    const first = focusable()?.[0];
    first?.focus();
    window.__lenis?.stop();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMenu();
        return;
      }
      if (event.key !== "Tab") return;
      const items = focusable();
      if (!items?.length) return;
      const firstItem = items[0];
      const lastItem = items[items.length - 1];
      if (event.shiftKey && document.activeElement === firstItem) {
        event.preventDefault();
        lastItem.focus();
      } else if (!event.shiftKey && document.activeElement === lastItem) {
        event.preventDefault();
        firstItem.focus();
      }
    };
    menu?.addEventListener("keydown", onKey);
    return () => {
      window.__lenis?.start();
      menu?.removeEventListener("keydown", onKey);
    };
  }, [open, closeMenu]);

  const motionItem = reduce ? fadeItem : item;
  const onDark = dark || open;
  const tone = onDark ? "text-paper" : "text-ink";
  const hidden = tucked && !open;
  const glass = scrolled && !open;

  return (
    <>
      <motion.header
        variants={bar}
        initial={false}
        animate="shown"
        className={`group/header fixed inset-x-0 top-0 z-50 transition-[color,translate,opacity] ease-out-expo ${tone} ${
          hidden ? "-translate-y-full opacity-0 duration-300" : "translate-y-0 opacity-100 duration-500"
        }`}
      >
        {/* Frosted bar: fades in once the page moves so the nav never sits
            straight on top of headlines or images. */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 border-b backdrop-blur-xl transition-[opacity,background-color,border-color] duration-500 ${
            onDark
              ? "border-line-dark bg-ink/90 group-hover/header:bg-ink"
              : "border-line bg-paper/90 group-hover/header:bg-paper"
          } ${glass ? "opacity-100" : "opacity-0"}`}
        />
        <Container
          className={`relative flex items-center justify-between gap-4 transition-[height] duration-500 ease-out-expo ${
            glass ? "h-[64px] md:h-[72px]" : "h-[76px] md:h-24"
          }`}
        >
          <motion.a
            variants={motionItem}
            href={onHome ? "#top" : "/"}
            aria-label={site.name}
            className="relative z-10 inline-flex focus-visible:outline-2 focus-visible:outline-offset-4"
            onClick={() => setOpen(false)}
          >
            <StudioLogo
              tone={onDark ? "paper" : "ink"}
              draw
              className="h-7 w-auto transition-opacity md:h-9"
            />
          </motion.a>

          <nav aria-label="Sections" className="hidden md:block">
            <ul
              onPointerLeave={() => setHovered(null)}
              className="flex items-center gap-0.5"
            >
              {site.nav.map((item, index) => {
                const isActive = active === item.href;
                const lit = (hovered ?? active) === item.href;
                return (
                  <motion.li
                    key={item.href}
                    variants={motionItem}
                    className="relative"
                  >
                    {lit ? (
                      <motion.span
                        layoutId="nav-pill"
                        aria-hidden="true"
                        className={`absolute inset-0 rounded-full ${onDark ? "bg-white/[0.12]" : "bg-ink/[0.07]"}`}
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 36,
                          mass: 0.7,
                        }}
                      />
                    ) : null}
                    <a
                      href={item.href.startsWith("#") ? (onHome ? item.href : `/${item.href}`) : item.href}
                      aria-current={isActive ? "location" : undefined}
                      onPointerEnter={() => setHovered(item.href)}
                      onFocus={() => setHovered(item.href)}
                      onBlur={() => setHovered(null)}
                      className={`roll-trigger relative flex items-center gap-1.5 rounded-full px-4 py-2.5 text-sm font-medium tracking-[0.01em] transition-opacity duration-500 focus-visible:outline-2 focus-visible:outline-offset-2 ${
                        lit || isActive ? "opacity-100" : "opacity-65"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className="text-[9px] tabular-nums opacity-50"
                      >
                        0{index + 1}
                      </span>
                      <RollText text={item.label} />
                      {isActive ? (
                        <motion.span
                          layoutId="nav-dot"
                          aria-hidden="true"
                          className="absolute bottom-1 left-1/2 size-1 -translate-x-1/2 rounded-full bg-accent"
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 32,
                          }}
                        />
                      ) : null}
                    </a>
                  </motion.li>
                );
              })}
            </ul>
          </nav>

          <div className="relative z-10 flex items-center gap-2">
            <motion.div variants={motionItem}>
              <Magnetic>
                <a
                  href={onHome ? site.cta.href : `/${site.cta.href}`}
                  className={`roll-trigger group relative inline-flex min-h-11 items-center gap-2 overflow-hidden rounded-full px-5 text-sm font-medium transition-colors duration-500 focus-visible:outline-2 focus-visible:outline-offset-4 ${
                    onDark ? "bg-paper text-ink" : "bg-ink text-paper"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 translate-y-full rounded-[inherit] bg-accent transition-transform duration-[650ms] ease-out-expo group-hover:translate-y-0"
                  />
                  <span
                    aria-hidden="true"
                    className="relative size-1.5 rounded-full bg-accent transition-colors group-hover:bg-ink"
                  />
                  <span className="relative group-hover:text-ink">
                    <RollText text={site.cta.label} />
                  </span>
                </a>
              </Magnetic>
            </motion.div>
            <motion.button
              variants={motionItem}
              type="button"
              ref={menuButtonRef}
              className={`relative inline-flex size-11 items-center justify-center rounded-full border transition-colors md:hidden ${
                onDark ? "border-line-dark" : "border-line"
              }`}
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((current) => !current)}
            >
              <span
                aria-hidden="true"
                className={`absolute h-px w-4 bg-current transition-transform duration-500 ease-out-expo ${
                  open ? "rotate-45" : "-translate-y-[3px]"
                }`}
              />
              <span
                aria-hidden="true"
                className={`absolute h-px w-4 bg-current transition-transform duration-500 ease-out-expo ${
                  open ? "-rotate-45" : "translate-y-[3px]"
                }`}
              />
            </motion.button>
          </div>
        </Container>
      </motion.header>

      <AnimatePresence>
        {open ? (
          <motion.nav
            ref={menuRef}
            id="mobile-nav"
            aria-label="Mobile navigation"
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-40 flex flex-col justify-end bg-ink px-5 pt-28 pb-10 text-paper md:hidden"
            initial={
              reduce ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)" }
            }
            animate={reduce ? { opacity: 1 } : { clipPath: "inset(0 0 0% 0)" }}
            exit={reduce ? { opacity: 0 } : { clipPath: "inset(0 0 100% 0)" }}
            transition={{
              duration: reduce ? 0.2 : 0.8,
              ease: [0.76, 0, 0.24, 1],
            }}
          >
            <ul className="flex flex-col gap-1">
              {site.nav.map((item, index) => (
                <li
                  key={item.href}
                  className="overflow-hidden border-b border-line-dark"
                >
                  <motion.a
                    href={item.href.startsWith("#") ? (onHome ? item.href : `/${item.href}`) : item.href}
                    aria-current={active === item.href ? "location" : undefined}
                    className={`flex items-baseline justify-between py-3 font-serif text-[clamp(2.4rem,11vw,3.4rem)] leading-none tracking-[-0.04em] transition-opacity ${
                      active === item.href ? "opacity-100" : "opacity-60"
                    }`}
                    onClick={closeMenu}
                    initial={reduce ? false : { y: "110%" }}
                    animate={{ y: "0%" }}
                    transition={{
                      duration: 0.9,
                      delay: 0.25 + index * 0.06,
                      ease,
                    }}
                  >
                    {item.label}
                    <span className="flex items-center gap-2 font-sans text-sm tracking-[0.12em] text-paper/70">
                      {active === item.href ? (
                        <span className="size-1.5 rounded-full bg-accent" />
                      ) : null}
                      0{index + 1}
                    </span>
                  </motion.a>
                </li>
              ))}
            </ul>
            <motion.div
              className="mt-10 flex items-center justify-between text-sm text-paper/60"
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6, ease }}
            >
              <a href={`mailto:${site.email}`} className="draw-line">
                {site.email}
              </a>
              <a
                href={onHome ? site.cta.href : `/${site.cta.href}`}
                onClick={closeMenu}
                className="rounded-full bg-paper px-5 py-3 font-medium text-ink"
              >
                {site.cta.label}
              </a>
            </motion.div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </>
  );
}
