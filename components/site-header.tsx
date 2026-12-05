"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { Container } from "@/components/container";
import { StudioLogo } from "@/components/studio-logo";
import { Magnetic } from "@/components/ui/magnetic";
import { RollText } from "@/components/ui/roll-text";
import { site } from "@/content/site";

const ease = [0.22, 1, 0.36, 1] as const;

/** Header items lift away one by one on scroll down and drop back in on scroll up. */
const bar = {
  shown: { transition: { staggerChildren: 0.05, delayChildren: 0.04 } },
  hidden: { transition: { staggerChildren: 0.035, staggerDirection: -1 } },
};

const item = {
  shown: {
    y: "0%",
    opacity: 1,
    filter: "blur(0px)",
    transition: { duration: 0.8, ease },
  },
  hidden: {
    y: "-160%",
    opacity: 0,
    filter: "blur(6px)",
    transition: { duration: 0.55, ease: [0.55, 0, 0.75, 0.25] as const },
  },
};

const fadeItem = {
  shown: { opacity: 1, transition: { duration: 0.3 } },
  hidden: { opacity: 0, transition: { duration: 0.2 } },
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
function sectionInView(): string | null {
  const line = window.innerHeight * 0.4;
  let current: string | null = null;
  for (const item of site.nav) {
    const section = document.querySelector(item.href);
    if (section && section.getBoundingClientRect().top <= line) {
      current = item.href;
    }
  }
  return current;
}

export function SiteHeader() {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(true);
  const [hidden, setHidden] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);

  useEffect(() => {
    let last = window.scrollY;
    let frame = 0;

    const update = () => {
      frame = 0;
      const y = window.scrollY;
      setDark(themeUnderHeader() === "dark");
      setActive(sectionInView());
      if (Math.abs(y - last) > 6) {
        setHidden(y > last && y > 240);
        last = y;
      }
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
  }, []);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 768px)");
    const onChange = () => media.matches && setOpen(false);
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!open) {
      return;
    }
    window.__lenis?.stop();
    const onKey = (event: KeyboardEvent) =>
      event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      window.__lenis?.start();
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const motionItem = reduce ? fadeItem : item;
  const onDark = dark || open;
  const tone = onDark ? "text-paper" : "text-ink";

  return (
    <>
      <motion.header
        variants={bar}
        initial={false}
        animate={hidden && !open ? "hidden" : "shown"}
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-700 ${tone} ${
          hidden && !open ? "pointer-events-none" : ""
        }`}
      >
        <Container className="flex h-[76px] items-center justify-between gap-4 md:h-24">
          <motion.a
            variants={motionItem}
            href="#top"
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
                      href={item.href}
                      aria-current={isActive ? "location" : undefined}
                      onPointerEnter={() => setHovered(item.href)}
                      onFocus={() => setHovered(item.href)}
                      onBlur={() => setHovered(null)}
                      className={`roll-trigger relative flex items-center gap-1.5 rounded-full px-4 py-2.5 text-[13px] font-medium tracking-[0.01em] transition-opacity duration-500 focus-visible:outline-2 focus-visible:outline-offset-2 ${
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
                  href={site.cta.href}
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
            id="mobile-nav"
            aria-label="Sections"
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
                    href={item.href}
                    aria-current={active === item.href ? "location" : undefined}
                    className={`flex items-baseline justify-between py-3 font-serif text-[clamp(2.4rem,11vw,3.4rem)] leading-none tracking-[-0.04em] transition-opacity ${
                      active === item.href ? "opacity-100" : "opacity-60"
                    }`}
                    onClick={() => setOpen(false)}
                    initial={reduce ? false : { y: "110%" }}
                    animate={{ y: "0%" }}
                    transition={{
                      duration: 0.9,
                      delay: 0.25 + index * 0.06,
                      ease,
                    }}
                  >
                    {item.label}
                    <span className="flex items-center gap-2 font-sans text-xs tracking-[0.2em] text-paper/40">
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
                href={site.cta.href}
                onClick={() => setOpen(false)}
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
