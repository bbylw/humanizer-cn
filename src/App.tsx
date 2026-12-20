import Masthead from "./components/Masthead";
import Hero from "./components/Hero";
import Ticker from "./components/Ticker";
import WhatChanges from "./components/WhatChanges";
import Patterns from "./components/Patterns";
import Voice from "./components/Voice";
import Method from "./components/Method";
import Example from "./components/Example";
import Usage from "./components/Usage";
import Evidence from "./components/Evidence";
import Install from "./components/Install";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div id="top" className="site-shell">
      <a className="skip-link" href="#main">
        跳到主要内容
      </a>
      <div className="paper-grain" aria-hidden />

      <div className="relative z-10">
        <Masthead />

        <main id="main">
          <Hero />
          <Ticker />
          <WhatChanges />
          <Patterns />
          <Voice />
          <Method />
          <Example />
          <Usage />
          <Evidence />
          <Install />
        </main>

        <Footer />
      </div>
    </div>
  );
}