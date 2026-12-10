"use client";
import Image from "next/image";
import { useEffect, useState } from "react";

const LINES = ["Hi, my name is Maneesha.", "I build Angular apps."];

export default function IntroAvatar() {
  const [typed, setTyped] = useState<[number, number]>([0, 0]);

  useEffect(() => {
    // Show full text immediately for users who prefer reduced motion.
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTyped([LINES[0].length, LINES[1].length]);
      return;
    }
    let line = 0, count = 0;
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      count++;
      setTyped(line === 0 ? [count, 0] : [LINES[0].length, count]);
      if (count < LINES[line].length) timer = setTimeout(tick, 55);
      else if (line === 0) { line = 1; count = 0; timer = setTimeout(tick, 900); }
    };
    timer = setTimeout(tick, 700);
    return () => clearTimeout(timer);
  }, []);

  const done = typed[1] === LINES[1].length;

  return (
    <div className="mx-auto flex w-64 flex-col items-center sm:w-72">
      {/* Speech bubble */}
      <div role="text" aria-label={LINES.join(" ")} className="relative mb-4 w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm shadow-sm dark:border-slate-700 dark:bg-panel">
        <span className="wave mr-1 inline-block origin-[70%_70%]" aria-hidden>👋</span>
        <span aria-hidden>
          <span className="font-medium">{LINES[0].slice(0, typed[0])}</span>
          {typed[0] > 0 && <br />}
          <span className="text-mute dark:text-slate-400">{LINES[1].slice(0, typed[1])}</span>
          {!done && <span className="caret ml-0.5 inline-block h-4 w-px translate-y-0.5 bg-angular" />}
        </span>
        <span className="absolute -bottom-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 border-b border-r border-slate-300 bg-white dark:border-slate-700 dark:bg-panel" />
      </div>
      <Image src="/maneesha.webp" alt="Portrait of Maneesha Mohan" width={288} height={288} priority
        className="portrait h-64 w-64 rounded-full border-4 border-white object-cover shadow-md ring-1 ring-slate-300 sm:h-72 sm:w-72 dark:border-panel dark:ring-slate-700" />
    </div>
  );
}
