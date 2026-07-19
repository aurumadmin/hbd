import { useEffect, useState } from "react";
import confetti from "canvas-confetti";
import FloatingBackground from "./components/FloatingBackground";
import TypingHero from "./components/TypingHero";
import GiftBoxes from "./components/GiftBoxes";
import CakeSection from "./components/CakeSection";
import WishesGallery from "./components/WishesGallery";
import Footer from "./components/Footer";

export default function App() {
  const [showIntro, setShowIntro] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShowIntro(false), 2600);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!showIntro) {
      confetti({
        particleCount: 120,
        spread: 90,
        origin: { y: 0.3 },
        colors: ["#0ea5e9", "#38bdf8", "#7dd3fc", "#bae6fd", "#ffffff"],
      });
    }
  }, [showIntro]);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-gradient-to-b from-sky-50 via-blue-50 to-cyan-50">
      {showIntro && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-4 bg-gradient-to-br from-sky-400 via-sky-300 to-blue-400">
          <div className="animate-bounce text-7xl">🎈</div>
          <h1 className="animate-pulse text-center text-2xl font-extrabold tracking-wide text-white drop-shadow-lg sm:text-4xl">
            Getting your surprise ready...
          </h1>
        </div>
      )}

      <FloatingBackground />

      {/* Hero */}
      <header className="relative z-10 flex min-h-[85vh] flex-col items-center justify-center px-6 text-center">
        <p className="mb-4 rounded-full bg-white/70 px-5 py-1.5 text-sm font-semibold tracking-wide text-sky-600 shadow-sm backdrop-blur">
          🎊 A Special Day For A Special Person 🎊
        </p>
        <h1 className="mb-4 text-4xl font-extrabold leading-tight text-sky-700 drop-shadow-sm sm:text-6xl md:text-7xl">
          Happy Birthday
          <br />
          <span className="bg-gradient-to-r from-sky-500 via-blue-500 to-cyan-400 bg-clip-text text-transparent">
            Aizah! 🎂
          </span>
        </h1>
        <TypingHero />
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-4xl">
          <span className="animate-bounce [animation-delay:0s]">🎈</span>
          <span className="animate-bounce [animation-delay:0.15s]">🎉</span>
          <span className="animate-bounce [animation-delay:0.3s]">🎁</span>
          <span className="animate-bounce [animation-delay:0.45s]">🧁</span>
          <span className="animate-bounce [animation-delay:0.6s]">✨</span>
        </div>
        <a
          href="#gifts"
          className="mt-10 animate-pulse rounded-full bg-gradient-to-r from-sky-500 to-blue-500 px-8 py-3 font-bold text-white shadow-lg shadow-sky-300 transition-transform hover:scale-105"
        >
          Open Your Surprises ↓
        </a>
      </header>

      <main>
        <div id="gifts">
          <GiftBoxes />
        </div>
        <CakeSection />
        <WishesGallery />

        <section className="relative z-10 mx-auto max-w-3xl px-6 py-16 text-center">
          <div className="rounded-3xl border border-sky-200 bg-white/80 p-8 shadow-xl shadow-sky-100 backdrop-blur sm:p-12">
            <p className="mb-2 text-4xl">💌</p>
            <h2 className="mb-4 text-2xl font-bold text-sky-800 sm:text-3xl">Dear Aizah,</h2>
            <p className="mx-auto max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              On this beautiful day, I just want you to know how much joy you bring into the lives
              of everyone around you. May this year reward you with success, surround you with
              love, and surprise you with happiness at every turn. Keep shining just the way you
              do. Happy Birthday! 🎈🎂✨
            </p>
            <p className="mt-6 text-sm font-semibold text-sky-500">With lots of love ❤️</p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
