import { SITE } from "../content/site";

const READ_LINKS = [
  { href: "#changes", label: "改写对照" },
  { href: "#patterns", label: "26 种模式" },
  { href: "#voice", label: "口吻与语域" },
  { href: "#example", label: "完整示例" },
];

const PROJECT_LINKS = [
  { href: "#install", label: "安装" },
  { href: SITE.skillMd, label: "SKILL.md", external: true },
  { href: SITE.github, label: "GitHub 源码", external: true },
  { href: SITE.skillsSh, label: "skills.sh 页面", external: true },
];

export default function Footer() {
  return (
    <footer id="site-footer" className="site-footer">
      <div className="container footer-main">
        <div className="footer-brand">
          <a href="#top" className="brand brand--footer" aria-label="Humanizer 返回顶部">
            <img src="/humanizer-logo.svg" alt="" className="brand-logo" />
            <span className="brand-name">Humanizer</span>
          </a>
          <p className="footer-tagline">把 AI 腔，改回人话。</p>
          <p className="footer-desc">
            整理自 blader/humanizer 的 README，以 MIT 协议发布，仅作学习交流用途。
          </p>
        </div>

        <nav className="footer-col" aria-label="阅读">
          <h2>阅读</h2>
          <ul>
            {READ_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <nav className="footer-col" aria-label="项目">
          <h2>项目</h2>
          <ul>
            {PROJECT_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  {...(link.external
                    ? { target: "_blank", rel: "noreferrer" }
                    : {})}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="container footer-bottom">
        <p className="footer-meta">
          <span>MIT License · 版本 {SITE.version}</span>
          <span className="footer-meta-tail">面向英文散文</span>
        </p>
        <p className="footer-bottom-right">
          <a href="#top" className="footer-top-link">回到顶部</a>
        </p>
      </div>
      <div className="rule-band" aria-hidden />
    </footer>
  );
}