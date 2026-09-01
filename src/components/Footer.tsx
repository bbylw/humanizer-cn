export default function Footer() {
  return (
    <footer className="mt-24 border-t border-rule bg-sunken">
      <div className="mx-auto grid max-w-[1120px] gap-x-12 gap-y-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr]">
        <div>
          <div className="flex items-center gap-2.5">
            <img src="/humanizer-logo.svg" alt="" className="h-7 w-7" />
            <span className="font-display text-[1.25rem] font-black text-ink-strong">
              Humanizer
            </span>
          </div>
          <p className="mt-4 max-w-[46ch] text-[0.9rem] leading-[1.9] text-ink-muted">
            本站整理自 blader/humanizer 的 README，采用「墨纸·朱砂」刊物版式，仅作学习交流用途。Humanizer
            以 MIT 协议发布。
          </p>
        </div>

        <nav aria-label="相关资源">
          <p className="font-display text-[1rem] font-bold text-ink-strong">
            相关资源
          </p>
          <ul className="mt-3 space-y-2 text-[0.9rem] text-ink-muted">
            <li>
              <a className="transition-colors hover:text-cinnabar" href="https://github.com/blader/humanizer" target="_blank" rel="noreferrer">
                GitHub 仓库
              </a>
            </li>
            <li>
              <a className="transition-colors hover:text-cinnabar" href="https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing" target="_blank" rel="noreferrer">
                AI 写作迹象（维基百科）
              </a>
            </li>
            <li>
              <a className="transition-colors hover:text-cinnabar" href="https://skills.sh/blader/humanizer" target="_blank" rel="noreferrer">
                skills.sh 页面
              </a>
            </li>
            <li>
              <a className="transition-colors hover:text-cinnabar" href="#top">
                回到顶部
              </a>
            </li>
          </ul>
        </nav>
      </div>
      <div className="rule-band" aria-hidden />
    </footer>
  );
}
