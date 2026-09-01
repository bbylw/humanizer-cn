import Masthead from "./components/Masthead";
import Hero from "./components/Hero";
import Footer from "./components/Footer";
import { HowItWorks, Usage, Install } from "./components/Guide";
import Patterns from "./components/Patterns";
import Example from "./components/Example";
import Sources from "./components/Sources";

export default function App() {
  return (
    <div id="top" className="relative">
      <div className="paper-grain" aria-hidden />

      <div className="relative z-10">
        <Masthead />
        <Hero />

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
