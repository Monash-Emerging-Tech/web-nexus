"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { scramble } from "@/lib/scramble";

// Founding record confirmed by the founder (see docs/MNET.md, "Founding"):
// Rohan Kalanje founded MNET, and these eight were the original group. Names
// only for now - headshots can be added later.
const FOUNDING_GROUP: { name: string; founder?: boolean }[] = [
  { name: "Rohan Kalanje", founder: true },
  { name: "Jackie Ho" },
  { name: "Phoebe Zhang" },
  { name: "Edric Lay" },
  { name: "Richard Liu" },
  { name: "Alicia Karliner" },
  { name: "Ayomide Ayorinde" },
  { name: "Jordan Z" },
];

// Seconds. Rows cascade in after the panel has settled.
const ROWS_START = 0.2;
const ROW_STAGGER = 0.06;
const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

/** A name that resolves out of the site's scramble effect after `delay`. */
const DecodedName = ({
  name,
  delay,
  decode,
}: {
  name: string;
  delay: number;
  decode: boolean;
}) => {
  const [text, setText] = useState(decode ? "" : name);

  useEffect(() => {
    if (!decode) return;
    let cancel = () => {};
    const timer = window.setTimeout(() => {
      cancel = scramble({
        to: name,
        mode: "converge",
        duration: 420,
        tick: 45,
        onUpdate: setText,
      });
    }, delay * 1000);
    return () => {
      window.clearTimeout(timer);
      cancel();
    };
  }, [name, delay, decode]);

  return (
    <>
      <span className="sr-only">{name}</span>
      <span aria-hidden>{text || " "}</span>
    </>
  );
};

/**
 * A quiet "The founding group" link that opens a small dialog listing the
 * original eight. Sits inside the founding entry of the About Us timeline.
 */
const FoundingGroup = () => {
  const [open, setOpen] = useState(false);
  const [portalTarget, setPortalTarget] = useState<HTMLElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const titleId = useId();
  const reduceMotion = useReducedMotion() ?? false;

  const openDialog = () => {
    setPortalTarget(document.body);
    setOpen(true);
  };

  const closeDialog = useCallback(() => {
    setOpen(false);
    triggerRef.current?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = "hidden";
    closeRef.current?.focus({ preventScroll: true });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeDialog();
      } else if (e.key === "Tab") {
        // Close is the dialog's only focusable element: keep focus inside.
        e.preventDefault();
        closeRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      root.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, closeDialog]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        data-ccursor
        onClick={openDialog}
        aria-haspopup="dialog"
        aria-expanded={open}
        className="group mt-4 inline-flex items-center gap-2.5 rounded font-offbit text-base text-white/60 transition-colors duration-300 hover:text-white focus-visible:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DC003B]"
      >
        <span
          aria-hidden
          className="h-2 w-2 rotate-45 border border-[#DC003B] transition-all duration-500 group-hover:rotate-[225deg] group-hover:bg-[#DC003B]"
        />
        <span className="underline decoration-white/25 underline-offset-4 transition-colors duration-300 group-hover:decoration-[#DC003B]">
          The founding group
        </span>
      </button>

      {portalTarget &&
        createPortal(
          <AnimatePresence>
            {open && (
              <motion.div
                key="founding-group"
                className="fixed inset-0 z-[70] flex items-center justify-center p-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
              >
                <div
                  aria-hidden
                  onClick={closeDialog}
                  className="absolute inset-0 bg-black/70 backdrop-blur-sm"
                />
                <motion.div
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby={titleId}
                  className="relative max-h-[calc(100dvh-2rem)] w-full max-w-md overflow-y-auto overscroll-contain rounded-2xl border border-white/10 bg-[#111111] p-6 shadow-2xl md:p-8"
                  initial={reduceMotion ? false : { y: 24, scale: 0.96 }}
                  animate={{ y: 0, scale: 1 }}
                  exit={reduceMotion ? undefined : { y: 10, scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 320, damping: 28 }}
                >
                  {/* accent line draws across the top as the panel lands */}
                  <motion.span
                    aria-hidden
                    className="absolute left-0 top-0 h-[2px] w-full origin-left bg-[#DC003B]"
                    initial={reduceMotion ? false : { scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.7, ease: EASE_OUT, delay: 0.1 }}
                  />

                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-offbit-dot text-sm font-bold uppercase tracking-widest text-[#FF0044]">
                        Est. 2024
                      </p>
                      <h3
                        id={titleId}
                        className="mt-1 font-offbit text-2xl font-bold text-white md:text-3xl"
                      >
                        The Founding Group
                      </h3>
                    </div>
                    <button
                      ref={closeRef}
                      type="button"
                      onClick={closeDialog}
                      aria-label="Close"
                      className="-mr-2 -mt-2 flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white/60 transition-colors duration-200 hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-[#DC003B]"
                    >
                      <svg
                        viewBox="0 0 16 16"
                        className="h-4 w-4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        aria-hidden="true"
                      >
                        <path d="M3 3l10 10M13 3L3 13" />
                      </svg>
                    </button>
                  </div>

                  <p className="mt-3 font-offbit text-base leading-relaxed text-white/60">
                    The original eight who started MNET. Everything since is
                    built on their work.
                  </p>

                  <ul className="mt-5 list-none p-0">
                    {FOUNDING_GROUP.map((member, i) => {
                      const delay = reduceMotion
                        ? 0
                        : ROWS_START + i * ROW_STAGGER;
                      return (
                        <motion.li
                          key={member.name}
                          className="flex items-baseline justify-between gap-4 overflow-hidden border-t border-white/[0.07] py-2.5"
                          initial={
                            reduceMotion
                              ? { opacity: 0 }
                              : { opacity: 0, x: -10 }
                          }
                          animate={{ opacity: 1, x: 0 }}
                          transition={{
                            duration: 0.4,
                            ease: EASE_OUT,
                            delay,
                          }}
                        >
                          <span className="whitespace-nowrap font-offbit text-lg font-bold text-white">
                            <DecodedName
                              name={member.name}
                              delay={delay}
                              decode={!reduceMotion}
                            />
                          </span>
                          <motion.span
                            className={`shrink-0 font-offbit text-sm ${
                              member.founder
                                ? "font-bold text-[#FF0044]"
                                : "text-white/50"
                            }`}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{
                              duration: 0.3,
                              delay: reduceMotion ? 0 : delay + 0.35,
                            }}
                          >
                            {member.founder ? "Founder" : "Founding member"}
                          </motion.span>
                        </motion.li>
                      );
                    })}
                  </ul>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          portalTarget,
        )}
    </>
  );
};

export default FoundingGroup;
