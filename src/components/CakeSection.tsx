import { useState } from "react";
import confetti from "canvas-confetti";

export default function CakeSection() {
  const [litCandles, setLitCandles] = useState([true, true, true, true, true]);

  const blowCandle = (idx: number) => {
    setLitCandles((prev) => prev.map((lit, i) => (i === idx ? false : lit)));
  };

  const allBlown = litCandles.every((lit) => !lit);

  const celebrate = () => {
    confetti({
      particleCount: 160,
      spread: 100,
      origin: { y: 0.5 },
      colors: ["#0ea5e9", "#38bdf8", "#7dd3fc", "#bae6fd", "#ffffff"],
    });
  };

  return (
    <section className="relative z-10 mx-auto max-w-3xl px-6 py-16 text-center">
      <h2 className="mb-3 text-3xl font-bold text-sky-800 sm:text-4xl">🎂 Make a Wish, Aizah 🎂</h2>
      <p className="mb-10 text-sky-600/80">Click each candle to blow it out, then make your wish!</p>

      <div className="relative mx-auto flex w-fit flex-col items-center">
        <div className="mb-2 flex gap-3">
          {litCandles.map((lit, idx) => (
            <button
              key={idx}
              onClick={() => blowCandle(idx)}
              className="relative flex flex-col items-center focus:outline-none"
              aria-label="Blow candle"
            >
              <span
                className={`mb-1 h-4 w-2 rounded-full bg-gradient-to-t from-orange-400 to-yellow-200 transition-opacity duration-300 ${
                  lit ? "opacity-100 animate-pulse" : "opacity-0"
                }`}
                style={{ boxShadow: lit ? "0 0 12px 4px rgba(250, 204, 21, 0.8)" : "none" }}
              />
              <span className="h-10 w-3 rounded-sm bg-sky-300" />
            </button>
          ))}
        </div>

        <div className="relative h-24 w-64 rounded-t-3xl bg-gradient-to-b from-sky-200 to-sky-300 shadow-lg sm:w-72">
          <div className="absolute -top-3 left-0 right-0 h-6 rounded-full bg-sky-100" />
        </div>
        <div className="h-10 w-72 rounded-b-2xl bg-gradient-to-b from-blue-300 to-blue-400 shadow-lg sm:w-80" />
      </div>

      <div className="mt-10 min-h-[3rem]">
        {allBlown ? (
          <div className="animate-[fadeIn_0.6s_ease-in]">
            <p className="mb-4 text-lg font-semibold text-sky-700">
              ✨ Your wish is on its way to the stars, Aizah! ✨
            </p>
            <button
              onClick={celebrate}
              className="rounded-full bg-gradient-to-r from-sky-500 to-blue-500 px-8 py-3 font-bold text-white shadow-lg shadow-sky-300 transition-transform hover:scale-105 active:scale-95"
            >
              Celebrate! 🎉
            </button>
          </div>
        ) : (
          <p className="text-sm text-sky-500">
            {litCandles.filter(Boolean).length} candle
            {litCandles.filter(Boolean).length !== 1 ? "s" : ""} left to blow...
          </p>
        )}
      </div>
    </section>
  );
}
