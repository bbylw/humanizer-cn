import { useMemo, useState, type CSSProperties } from "react";
import { PATTERN_GROUPS, PATTERN_TOTAL, type Pattern } from "../content/patterns";
import { SITE } from "../content/site";
import { renderInline } from "../lib/inline";
import { CloseIcon, SearchIcon } from "./Icons";
import { SectionHead } from "./Section";

type FlatPattern = Pattern & { letter: string; groupLabel: string };

const ALL_PATTERNS: FlatPattern[] = PATTERN_GROUPS.flatMap((group) =>
  group.patterns.map((pattern) => ({
    ...pattern,
    letter: group.letter,
    groupLabel: group.label,
  })),
);

function PatternCard({ pattern, order }: { pattern: FlatPattern; order: number }) {
  return (
    <article
      className="pattern-card"
      style={{ "--card-i": Math.min(order, 8) } as CSSProperties}
    >
      <header className="pattern-head">
        <span className="pattern-no" aria-hidden>
          {String(pattern.no).padStart(2, "0")}
        </span>
        <div className="pattern-titles">
          <h3>
            <span className="sr-only">模式 {pattern.no}：</span>
            {pattern.name}
          </h3>
          <p className="pattern-en">{pattern.nameEn}</p>
        </div>
        <span className="pattern-letter" title={pattern.groupLabel}>
          {pattern.letter}
        </span>
      </header>

      <div className="pattern-lines">
        <div className="pattern-line pattern-line--before">
          <span className="pattern-line-tag">原稿</span>
          <p>
            <del>{renderInline(pattern.before)}</del>
          </p>
        </div>
        <div className="pattern-line pattern-line--after">
          <span className="pattern-line-tag">改写</span>
          <p>{renderInline(pattern.after)}</p>
        </div>
      </div>

      <p className="pattern-hint">{pattern.hint}</p>
    </article>
  );
}

export default function Patterns() {
  const [groupId, setGroupId] = useState("all");
  const [query, setQuery] = useState("");

  const normalizedQuery = query.trim().toLowerCase();

  const filtered = useMemo(() => {
    return ALL_PATTERNS.filter((pattern) => {
      const matchesGroup =
        groupId === "all" ||
        PATTERN_GROUPS.find((group) => group.id === groupId)?.letter ===
          pattern.letter;
      if (!matchesGroup) return false;
      if (!normalizedQuery) return true;
      const haystack = [
        String(pattern.no),
        `#${pattern.no}`,
        pattern.name,
        pattern.nameEn,
        pattern.before,
        pattern.after,
        pattern.hint,
        pattern.groupLabel,
        pattern.letter,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(normalizedQuery);
    });
  }, [groupId, normalizedQuery]);

  function resetFilters() {
    setGroupId("all");
    setQuery("");
  }

  return (
    <section
      id="patterns"
      className="section section--ink patterns"
      aria-labelledby="patterns-title"
    >
      <div className="container">
        <SectionHead
          id="patterns"
          no="02"
          eyebrow="The 26 patterns"
          title="26 种 AI 写作迹象。"
          lede={
            <>
              按强度从高到低排列。一个词或标点很少能单独说明问题：较弱的模式只在附近出现其他迹象时才触发。完整规则与例外见{" "}
              <a href={SITE.skillMd} target="_blank" rel="noreferrer">
                SKILL.md
              </a>
              。
            </>
          }
        />

        <div className="pattern-controls">
          <div className="pattern-search">
            <SearchIcon size={17} />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="搜索模式、例句或编号…"
              aria-label="搜索模式、例句或编号"
              autoComplete="off"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="清除搜索词"
                className="pattern-search-clear"
              >
                <CloseIcon size={14} />
              </button>
            )}
          </div>

          <div className="pattern-groups" role="group" aria-label="按类别筛选">
            <button
              type="button"
              aria-pressed={groupId === "all"}
              onClick={() => setGroupId("all")}
              className={`pattern-chip ${groupId === "all" ? "is-active" : ""}`}
            >
              <span>全部</span>
              <span className="pattern-chip-count">{PATTERN_TOTAL}</span>
            </button>
            {PATTERN_GROUPS.map((group) => (
              <button
                key={group.id}
                type="button"
                aria-pressed={groupId === group.id}
                onClick={() => setGroupId(group.id)}
                className={`pattern-chip ${groupId === group.id ? "is-active" : ""}`}
                title={group.labelEn}
              >
                <span className="pattern-chip-letter">{group.letter}</span>
                <span>{group.label}</span>
                <span className="pattern-chip-count">
                  {group.patterns.length}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="pattern-meta">
          <p aria-live="polite">
            显示 {filtered.length} / {PATTERN_TOTAL} 条
            {groupId !== "all" && (
              <span>
                {" "}
                ·{" "}
                {PATTERN_GROUPS.find((group) => group.id === groupId)?.label}
              </span>
            )}
            {normalizedQuery && <span> · 搜索「{query.trim()}」</span>}
          </p>
          {(groupId !== "all" || query) && (
            <button type="button" onClick={resetFilters} className="text-btn">
              重置筛选
            </button>
          )}
        </div>

        {filtered.length > 0 ? (
          <div className="pattern-grid" key={`${groupId}-${normalizedQuery}`}>
            {filtered.map((pattern, index) => (
              <PatternCard key={pattern.no} pattern={pattern} order={index} />
            ))}
          </div>
        ) : (
          <div className="pattern-empty">
            <p className="pattern-empty-title">没有找到匹配的模式。</p>
            <p>换一个关键词，或者清除筛选查看全部 26 条。</p>
            <button type="button" onClick={resetFilters} className="btn btn-cream">
              重置筛选
            </button>
          </div>
        )}
      </div>
    </section>
  );
}