import { useState } from "react";
import { RELEASES } from "../content/releases";
import { SITE, SOURCE_ITEMS } from "../content/site";
import { renderInline } from "../lib/inline";
import { CheckIcon } from "./Icons";
import { SectionHead } from "./Section";

const VISIBLE_RELEASES = 7;

export default function Evidence() {
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? RELEASES : RELEASES.slice(0, VISIBLE_RELEASES);
  const hiddenCount = RELEASES.length - VISIBLE_RELEASES;

  return (
    <section
      id="evidence"
      className="section section--paper evidence"
      aria-labelledby="evidence-title"
    >
      <div className="container">
        <SectionHead
          id="evidence"
          no="07"
          eyebrow="Evidence & sources"
          title="证据、边界与来源。"
          lede="把话说清楚：它能做什么、不能做什么，以及模式清单从哪里来。"
        />

        <div className="evidence-grid">
          <article className="evidence-card">
            <p className="card-kicker">Evidence & limits</p>
            <h3>盲测结果不错，但边界要讲清楚。</h3>
            <div className="evidence-stat-row">
              <p className="evidence-stat" aria-label="16 组中 16 组">
                16<span>/16</span>
              </p>
              <p className="evidence-stat-copy">
                在一场
                <a
                  href={SITE.comparisonIssue}
                  target="_blank"
                  rel="noreferrer"
                >
                  社区盲测
                </a>
                中，AI 评委在 16 组对照里全部更偏好 Humanizer
                的改写，而不是原稿。
              </p>
            </div>
            <ul className="evidence-caveats">
              <li>
                <span className="caveat-mark" aria-hidden>
                  !
                </span>
                <span>所有评委都来自同一个模型家族，结果不代表人类读者。</span>
              </li>
              <li>
                <span className="caveat-mark" aria-hidden>
                  !
                </span>
                <span>AI 检测器仍然标记了大多数改写结果。</span>
              </li>
            </ul>
            <div className="evidence-clear">
              <span className="evidence-clear-icon" aria-hidden>
                <CheckIcon size={16} />
              </span>
              <p>
                Humanizer 修改英文散文，面向人类读者。它不是用来绕过 AI
                检测器的工具。
              </p>
            </div>
          </article>

          <div className="source-list">
            <p className="card-kicker">Sources</p>
            <h3 className="source-heading">清单与研究的出处</h3>
            {SOURCE_ITEMS.map((source) => (
              <a
                key={source.title}
                href={source.href}
                target="_blank"
                rel="noreferrer"
                className="source-card"
              >
                <span className="source-meta">{source.meta}</span>
                <span className="source-title">{source.title}</span>
                <span className="source-desc">{source.desc}</span>
              </a>
            ))}
          </div>
        </div>

        <div className="versions">
          <div className="versions-head">
            <div>
              <p className="card-kicker">Version history</p>
              <h3>从 35 种模式，到 26 种。现在的最新版本是 5.0.2。</h3>
            </div>
            <a
              href={`${SITE.github}/blob/main/CHANGELOG.md`}
              target="_blank"
              rel="noreferrer"
              className="text-link"
            >
              查看完整 CHANGELOG
            </a>
          </div>

          <ol id="release-list" className="release-list">
            {visible.map((release, index) => (
              <li key={release.v} className="release-row">
                <div className="release-version">
                  <span className="release-dot" aria-hidden />
                  <span className="release-v">{release.v}</span>
                  {index === 0 && <span className="release-latest">最新</span>}
                </div>
                <p className="release-note">
                  {renderInline(release.note)}
                  {release.fixes?.map((number) => (
                    <a
                      key={number}
                      href={`${SITE.github}/issues/${number}`}
                      target="_blank"
                      rel="noreferrer"
                      className="release-fix"
                      aria-label={`查看 issue #${number}`}
                    >
                      #{number}
                    </a>
                  ))}
                </p>
              </li>
            ))}
          </ol>

          {hiddenCount > 0 && (
            <button
              type="button"
              className="btn btn-outline versions-toggle"
              aria-expanded={showAll}
              aria-controls="release-list"
              onClick={() => setShowAll((value) => !value)}
            >
              {showAll
                ? "收起更早版本"
                : `展开更早的 ${hiddenCount} 个版本`}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}