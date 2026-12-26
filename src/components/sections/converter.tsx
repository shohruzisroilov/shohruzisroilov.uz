"use client";

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/components/layout/language-provider";
import type { Script } from "@/lib/kirillotin/converter";

type Engine = typeof import("@/lib/kirillotin/converter");

const SAMPLE_OUTPUT = "Oʻzbekcha matnni shu yerga yozing";
const PANE = "title min-h-[3.8em] w-full break-words pt-[0.12em] text-[clamp(1.625rem,3.3vw,3.25rem)] !leading-[1.12]";

/**
 * KirilLotin.uz's own converter. The code is loaded when the visitor first
 * touches the field; until then the page shows a ready-made example.
 */
export function Converter() {
  const { t } = useLanguage();
  const [text, setText] = useState(t.project.sample);
  const [engine, setEngine] = useState<Engine | null>(null);
  const field = useRef<HTMLTextAreaElement>(null);

  const load = () => {
    if (!engine) import("@/lib/kirillotin/converter").then(setEngine);
  };

  // Text typed before React took over the field.
  useEffect(() => {
    const typed = field.current?.value;
    if (typed && typed !== t.project.sample) {
      setText(typed);
      load();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  let from: Script = "cyrillic";
  let output = SAMPLE_OUTPUT;
  if (engine) {
    from = text ? engine.detectScript(text) : "cyrillic";
    output = engine.convertText(text, from, engine.counterpartScript(from));
  } else if (text !== t.project.sample) {
    output = "";
  }
  const to: Script = from === "cyrillic" ? "latin-old" : "cyrillic";

  return (
    <div className="grid overflow-hidden rounded-[20px] bg-tile md:grid-cols-2">
      <div className="p-6 md:p-9">
        <div className="mb-5 flex min-h-[44px] items-center justify-between gap-4">
          <span className="note">{t.project.scripts[from]}</span>
          <button
            type="button"
            onClick={() => {
              setText("");
              load();
              field.current?.focus();
            }}
            className="link min-h-[44px]"
          >
            {t.project.clear}
          </button>
        </div>
        {/* The hidden copy of the text makes the field grow with it. */}
        <div className="grid">
          <div aria-hidden="true" className={`${PANE} invisible col-start-1 row-start-1 whitespace-pre-wrap`}>
            {text}{" "}
          </div>
          <textarea
            ref={field}
            value={text}
            onChange={(e) => setText(e.target.value)}
            onFocus={load}
            onPointerEnter={load}
            maxLength={600}
            lang="uz"
            spellCheck={false}
            aria-label={t.project.inputLabel}
            placeholder={t.project.placeholder}
            className={`${PANE} col-start-1 row-start-1 resize-none overflow-hidden bg-transparent placeholder:text-muted focus:outline-none`}
          />
        </div>
      </div>
      <div className="border-t border-line p-6 md:border-l md:border-t-0 md:p-9">
        <div className="mb-5 flex min-h-[44px] items-center">
          <span className="note">{t.project.scripts[to]}</span>
        </div>
        <output lang="uz" aria-label={t.project.outputLabel} className={`${PANE} block whitespace-pre-wrap`}>
          {output}
        </output>
      </div>
    </div>
  );
}
