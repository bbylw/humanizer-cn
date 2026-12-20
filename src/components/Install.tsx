import { useState, type KeyboardEvent } from "react";
import { motion, useReducedMotion } from "motion/react";
import { INSTALL_TARGETS, SITE } from "../content/site";
import { renderInline } from "../lib/inline";
import { useCopy } from "../lib/useCopy";
import CodeBlock from "./CodeBlock";
import { CheckIcon, CopyIcon } from "./Icons";
import { SectionHead } from "./Section";

export default function Install() {
  const [activeId, setActiveId] = useState(INSTALL_TARGETS[0].id);
  const reduce = useReducedMotion();
  const [copied, { copy }] = useCopy(SITE.installQuick);

  const active =
    INSTALL_TARGETS.find((item) => item.id === activeId) ?? INSTALL_TARGETS[0];

  function onTabKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    const keys = [
      "ArrowDown",
      "ArrowUp",
      "ArrowRight",
      "ArrowLeft",
      "Home",
      "End",
    ];
    if (!keys.includes(event.key)) return;
    event.preventDefault();
    const currentIndex = INSTALL_TARGETS.findIndex(
      (item) => item.id === activeId,
    );
    let nextIndex = currentIndex;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      nextIndex = (currentIndex + 1) % INSTALL_TARGETS.length;
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      nextIndex =
        (currentIndex - 1 + INSTALL_TARGETS.length) % INSTALL_TARGETS.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = INSTALL_TARGETS.length - 1;
    }
    const next = INSTALL_TARGETS[nextIndex];
    setActiveId(next.id);
    window.requestAnimationFrame(() => {
      document
        .querySelector<HTMLButtonElement>(`[data-install-tab="${next.id}"]`)
        ?.focus();
    });
  }

  return (
    <section
      id="install"
      className="section section--ink install"
      aria-labelledby="install-title"
    >
      <div className="container">
        <SectionHead
          id="install"
          no="08"
          eyebrow="Install"
          title="装进你的 Agent。"
          lede="一次安装，任何支持 skills 的 Agent 都能调用。选一个你常用的工具。"
        />

        <div className="install-layout">
          <div
            className="install-tabs"
            role="tablist"
            aria-label="安装方式"
            aria-orientation="vertical"
          >
            {INSTALL_TARGETS.map((target, index) => {
              const isActive = target.id === activeId;
              return (
                <button
                  key={target.id}
                  type="button"
                  role="tab"
                  id={`install-tab-${target.id}`}
                  data-install-tab={target.id}
                  aria-selected={isActive}
                  aria-controls="install-panel"
                  tabIndex={isActive ? 0 : -1}
                  onClick={() => setActiveId(target.id)}
                  onKeyDown={onTabKeyDown}
                  className={`install-tab ${isActive ? "is-active" : ""}`}
                >
                  <span className="install-tab-no">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="install-tab-label">{target.label}</span>
                  {target.kicker && (
                    <span className="install-tab-kicker">{target.kicker}</span>
                  )}
                </button>
              );
            })}
          </div>

          <div
            id="install-panel"
            role="tabpanel"
            aria-labelledby={`install-tab-${active.id}`}
            tabIndex={0}
            className="install-panel"
          >
            <motion.div
              key={active.id}
              initial={reduce ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reduce ? 0 : 0.35,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <div className="install-panel-head">
                <h3>{active.label}</h3>
                {active.kicker && (
                  <span className="install-panel-kicker">{active.kicker}</span>
                )}
              </div>
              <p className="install-desc">
                {renderInline(active.description)}
              </p>

              {active.blocks.map((block) => (
                <CodeBlock
                  key={`${active.id}-${block.label}`}
                  code={block.code}
                  lang={block.lang}
                  label={block.label}
                />
              ))}

              {active.link && (
                <a
                  href={active.link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-cream install-zip"
                >
                  {active.link.label}
                </a>
              )}

              {active.note && (
                <p className="install-note">{renderInline(active.note)}</p>
              )}
            </motion.div>
          </div>
        </div>

        <div className="install-strip">
          <div className="install-quick">
            <span className="install-quick-label">最快一条命令</span>
            <code lang="en">{SITE.installQuick}</code>
          </div>
          <div className="install-strip-actions">
            <button
              type="button"
              onClick={() => void copy()}
              className="btn btn-cream btn-sm"
            >
              {copied ? <CheckIcon size={15} /> : <CopyIcon size={15} />}
              {copied ? "已复制" : "复制命令"}
            </button>
            <a
              href={SITE.skillMd}
              target="_blank"
              rel="noreferrer"
              className="text-link text-link--cream"
            >
              查看 SKILL.md
            </a>
          </div>
          <span className="sr-only" role="status" aria-live="polite">
            {copied ? "安装命令已复制到剪贴板" : ""}
          </span>
        </div>
      </div>
    </section>
  );
}