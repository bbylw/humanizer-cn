import Masthead from "./components/Masthead";
import Hero from "./components/Hero";
import Footer from "./components/Footer";
import { HowItWorks, Usage, Install } from "./components/Guide";
import Patterns from "./components/Patterns";
import Example from "./components/Example";
import Sources from "./components/Sources";
import { Reveal } from "./components/motion";

const HERO_STATS = [
  { k: "35", v: "AI 写作模式" },
  { k: "3", v: "步骤：初稿 → 核查 → 重写" },
  { k: "0", v: "编造的事实" },
];

export default function App() {
  return (
    <div id="top" className="relative">
      <div className="paper-grain" aria-hidden />

      <div className="relative z-10">
        <Masthead />
        <Hero />

        {/* 数据带 */}
        <section className="mx-auto max-w-[1120px] px-4 sm:px-6">
          <Reveal className="grid grid-cols-3 border-y border-rule">
            {HERO_STATS.map((s) => (
              <div key={s.k} className="px-2 py-6 text-center sm:px-4">
                <p className="font-display text-3xl font-black text-cinnabar md:text-4xl">
                  {s.k}
                </p>
                <p className="mt-1 font-mono text-2xs uppercase tracking-[0.12em] text-ink-faint">
                  {s.v}
                </p>
              </div>
            ))}
          </Reveal>
        </section>

        <main className="pb-4">
          <HowItWorks />
          <Usage />
          <Patterns />
          <Example />
          <Install />
          <Sources />
        </main>

        <Footer />
      </div>
    </div>
  );
}
