const ITEMS = [
  "26 writing patterns",
  "6 groups",
  "English prose",
  "Leaves good writing alone",
  "Only the rewrite by default",
  "MIT",
];

export default function Ticker() {
  return (
    <aside className="ticker" aria-label="Humanizer 要点">
      <p className="sr-only">
        Humanizer 要点：26 种写作模式，6 组分类，面向英文散文，好文字原样保留，默认只交终稿，MIT
        开源。
      </p>
      <div className="ticker-track" aria-hidden="true">
        {[0, 1].map((copy) => (
          <div
            key={copy}
            className="ticker-group"
            data-clone={copy === 1 ? "true" : undefined}
          >
            {ITEMS.map((item) => (
              <span key={`${copy}-${item}`} className="ticker-item">
                <i className="ticker-dot" />
                {item}
              </span>
            ))}
          </div>
        ))}
      </div>
    </aside>
  );
}