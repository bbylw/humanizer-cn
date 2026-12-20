import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { HERO_DRAFT, HERO_NOTES, HERO_REWRITE } from "../content/examples";

type Mode = "compare" | "draft" | "rewrite";

const MODES: { id: Mode; label: string }[] = [
  { id: "compare", label: "对照" },
  { id: "draft", label: "原稿" },
  { id: "rewrite", label: "修订" },
];

const DRAFT_SENTENCES = [
  "We're excited to announce Undo Send.",
  "It's not just a 10-second delay — it's a smarter way to catch typos or missing attachments.",
  "Send with confidence.",
];

export default function HeroProof() {
  const [mode, setMode] = useState<Mode>("compare");
  const reduce = useReducedMotion();

  return (
    <div className="hero-proof">
      <div className="proof-shadow" aria-hidden />
      <div className="proof-sheet">
        <div className="proof-top">
          <div className="proof-meta">
            <span className="proof-tab">稿 01</span>
            <span>发布说明 · Undo Send</span>
          </div>
          <div
            className="proof-modes"
            role="group"
            aria-label="修订演示视图"
          >
            {MODES.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={mode === item.id}
                onClick={() => setMode(item.id)}
                className={mode === item.id ? "is-active" : undefined}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="proof-body">
          {mode !== "rewrite" && (
            <div
              className={`proof-draft ${mode === "compare" ? "is-compare" : ""}`}
            >
              <p className="proof-label">
                原稿 <span>DRAFT</span>
              </p>
              <p className="proof-draft-text" aria-label={HERO_DRAFT}>
                {DRAFT_SENTENCES.map((sentence, index) => (
                  <span key={index} className="proof-sentence">
                    {sentence}
                    {index < DRAFT_SENTENCES.length - 1 ? " " : ""}
                  </span>
                ))}
              </p>
            </div>
          )}

          {mode === "compare" && <div className="proof-divider" aria-hidden />}

          {mode !== "draft" && (
            <motion.div
              key={`rewrite-${mode}`}
              initial={reduce ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reduce ? 0 : 0.5,
                delay: reduce ? 0 : 0.12,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="proof-rewrite"
            >
              <p className="proof-label proof-label--after">
                修订稿 <span>REWRITE</span>
              </p>
              <p className="proof-rewrite-text">{HERO_REWRITE}</p>
            </motion.div>
          )}
        </div>

        {mode === "compare" && (
          <div className="proof-notes">
            <p className="proof-notes-title">红笔批注</p>
            <ul>
              {HERO_NOTES.map((note) => (
                <li key={note.no}>
                  <span className="proof-note-no">{note.no}</span>
                  <span>{note.text}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="proof-foot">
          <span className="proof-stamp">默认只交终稿</span>
          <span>10 秒 · 可撤回 · 事实未增未减</span>
        </div>
      </div>
    </div>
  );
}