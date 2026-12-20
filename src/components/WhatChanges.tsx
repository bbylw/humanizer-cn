import { useState, type KeyboardEvent } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  LEAVE_ALONE_QUOTE,
  WHAT_CHANGES,
  type ChangeExample,
} from "../content/examples";
import { renderInline } from "../lib/inline";
import { CheckIcon } from "./Icons";
import { SectionHead } from "./Section";

function ExamplePanel({ example }: { example: ChangeExample }) {
  return (
    <>
      <div className="change-panel-head">
        <span className="change-panel-index">{example.label}</span>
        <span className="change-panel-short">{example.short}</span>
        <span className="lang-tag">EN</span>
      </div>

      <div className="change-block change-block--draft">
        <p className="change-label">
          原稿 <span>DRAFT</span>
        </p>
        <p className="change-draft-text">{renderInline(example.before)}</p>
      </div>

      <div className="change-block change-block--after">
        <p className="change-label change-label--after">
          修订稿 <span>REWRITE</span>
        </p>
        <p className="change-after-text">{renderInline(example.after)}</p>
      </div>

      <p className="change-note">
        <span className="change-note-tag">批注</span>
        {example.note}
      </p>
    </>
  );
}

export default function WhatChanges() {
  const [activeId, setActiveId] = useState(WHAT_CHANGES[0].id);
  const reduce = useReducedMotion();
  const active =
    WHAT_CHANGES.find((item) => item.id === activeId) ?? WHAT_CHANGES[0];

  function onTabKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    const keys = ["ArrowDown", "ArrowUp", "ArrowRight", "ArrowLeft", "Home", "End"];
    if (!keys.includes(event.key)) return;
    event.preventDefault();
    const currentIndex = WHAT_CHANGES.findIndex((item) => item.id === activeId);
    let nextIndex = currentIndex;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      nextIndex = (currentIndex + 1) % WHAT_CHANGES.length;
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      nextIndex = (currentIndex - 1 + WHAT_CHANGES.length) % WHAT_CHANGES.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = WHAT_CHANGES.length - 1;
    }
    const next = WHAT_CHANGES[nextIndex];
    setActiveId(next.id);
    window.requestAnimationFrame(() => {
      document
        .querySelector<HTMLButtonElement>(`[data-change-tab="${next.id}"]`)
        ?.focus();
    });
  }

  return (
    <section
      id="changes"
      className="section section--paper"
      aria-labelledby="changes-title"
    >
      <div className="container">
        <SectionHead
          id="changes"
          no="01"
          eyebrow="What changes"
          title={
            <>
              删掉腔调，
              <br className="br-wide" />
              留下事实。
            </>
          }
          lede="Humanizer 会删掉填充词，把语气调成写给眼前这个读者看的样子。五个真实片段，点开看前后对照。"
        />

        <div className="changes-layout">
          <div
            className="change-tabs"
            role="tablist"
            aria-label="改写对照示例"
            aria-orientation="vertical"
          >
            {WHAT_CHANGES.map((item, index) => {
              const isActive = item.id === activeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  id={`change-tab-${item.id}`}
                  data-change-tab={item.id}
                  aria-selected={isActive}
                  aria-controls="change-panel"
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => setActiveId(item.id)}
                  onKeyDown={onTabKeyDown}
                  className={`change-tab ${isActive ? "is-active" : ""}`}
                >
                  <span className="change-tab-no">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="change-tab-copy">
                    <span className="change-tab-label">{item.label}</span>
                    <span className="change-tab-short">{item.short}</span>
                  </span>
                </button>
              );
            })}
          </div>

          <motion.div
            key={active.id}
            id="change-panel"
            role="tabpanel"
            aria-labelledby={`change-tab-${active.id}`}
            tabIndex={0}
            className="change-panel"
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduce ? 0 : 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <ExamplePanel example={active} />
          </motion.div>
        </div>

        <div className="leave-alone">
          <div className="leave-alone-mark" aria-hidden>
            <CheckIcon size={20} />
          </div>
          <div className="leave-alone-copy">
            <p className="leave-alone-kicker">
              好文字，原样留着 <span>LEAVE IT ALONE</span>
            </p>
            <blockquote>{LEAVE_ALONE_QUOTE}</blockquote>
          </div>
          <p className="leave-alone-note">
            当一段草稿本来就成立，Humanizer 会原样保留，不为了显示存在感而改。
          </p>
        </div>
      </div>
    </section>
  );
}