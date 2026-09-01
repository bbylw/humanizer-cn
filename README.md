# Humanizer · 站点

[humanizer.ndjp.net](https://humanizer.ndjp.net) 的源码：把 [blader/humanizer](https://github.com/blader/humanizer) 的 README 做成一个「墨纸·朱砂」刊物风的单页站。

Humanizer 会把充满 AI 腔调的文字改写得更像真人写的，同时不改变原意。基于维基百科「[AI 写作迹象](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing)」的 35 种模式。

## 开发

```sh
bun install
bun run dev      # 本地开发
bun run build    # 类型检查 + 构建
```

推送到 `main` 后由 GitHub Actions（`.github/workflows/deploy.yml`）自动构建并发布到 GitHub Pages，自定义域 `humanizer.ndjp.net`。

## 技术栈

Bun · Vite 8 · React 19 · TypeScript 7 · Tailwind 4 · motion · highlight.js

## 许可

内容整理自上游 MIT 协议仓库，本站源码同样以 MIT 发布。
