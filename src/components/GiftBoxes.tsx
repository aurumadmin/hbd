import { useState } from "react";
import confetti from "canvas-confetti";

interface GiftItem {
  emoji: string;
  color: string;
  glow: string;
  title: string;
  message: string;
}

const GIFTS: GiftItem[] = [
  {
    emoji: "🎁",
    color: "from-sky-300 to-sky-500",
    glow: "shadow-sky-300/60",
    title: "A Hidden Wish",
    message:
      "May your birthday be filled with laughter, love, and every little thing that makes your heart smile. 💙",
  },
  {
    emoji: "🎀",
    color: "from-blue-300 to-cyan-400",
    glow: "shadow-cyan-300/60",
    title: "A Secret Compliment",
    message:
      "You light up every room you walk into — your kindness is honestly your superpower, Aizah. ✨",
  },
  {
    emoji: "🎈",
    color: "from-cyan-300 to-sky-400",
    glow: "shadow-sky-300/60",
    title: "A Sweet Memory",
    message:
      "Every moment spent with you turns into a favorite memory. Here's to making many more! 🎈",
  },
  {
    emoji: "🧁",
    color: "from-sky-200 to-blue-400",
    glow: "shadow-blue-300/60",
    title: "A Tiny Promise",
    message:
      "No matter where life takes us, I promise to always be here cheering you on. Happy Birthday! 🧁",
  },
  {
    emoji: "🎊",
    color: "from-blue-200 to-sky-500",
    glow: "shadow-sky-400/60",
    title: "A Big Dream",
    message:
      "I hope this new year of your life brings you closer to every dream you've ever chased. 🌟",
  },
  {
    emoji: "💌",
    color: "from-sky-300 to-cyan-300",
    glow: "shadow-cyan-200/60",
    title: "A Love Note",
    message:
      "You deserve all the happiness in the world, today and always. Love you loads, Aizah! 💌",
  },
];

function GiftBox({ gift }: { gift: GiftItem }) {
  const [opened, setOpened] = useState(false);

  const handleOpen = () => {
    if (opened) return;
    setOpened(true);
    confetti({
      particleCount: 90,
      spread: 75,
      origin: { y: 0.6 },
      colors: ["#38bdf8", "#0ea5e9", "#bae6fd", "#e0f2fe", "#7dd3fc"],
    });
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <button
        onClick={handleOpen}
        className={`group relative flex h-32 w-32 items-center justify-center rounded-3xl bg-gradient-to-br ${gift.color} shadow-xl ${gift.glow} transition-transform duration-300 hover:-translate-y-2 hover:scale-105 active:scale-95 sm:h-36 sm:w-36`}
        aria-label="Open gift box"
      >
        <span
          className={`text-6xl transition-transform duration-500 ${
            opened ? "scale-125 rotate-6" : "group-hover:-rotate-6"
          }`}
        >
          {gift.emoji}
        </span>
        {!opened && (
          <span className="absolute -bottom-2 rounded-full bg-white/80 px-3 py-1 text-xs font-semibold text-sky-700 shadow-sm">
            Tap to open
          </span>
        )}
        <span className="absolute inset-0 -z-10 animate-ping rounded-3xl bg-sky-300/30 opacity-0 group-hover:opacity-100" />
      </button>

      <div
        className={`w-56 overflow-hidden rounded-2xl border border-sky-200 bg-white/90 text-center shadow-lg backdrop-blur transition-all duration-500 ease-out ${
          opened ? "max-h-56 translate-y-0 p-4 opacity-100" : "max-h-0 -translate-y-2 p-0 opacity-0"
        }`}
      >
        <p className="mb-1 text-sm font-bold text-sky-600">{gift.title}</p>
        <p className="text-sm leading-relaxed text-slate-600">{gift.message}</p>
      </div>
    </div>
  );
}

export default function GiftBoxes() {
  return (
    <section className="relative z-10 mx-auto max-w-5xl px-6 py-16">
      <div className="mb-12 text-center">
        <h2 className="text-3xl font-bold text-sky-800 sm:text-4xl">🎁 Surprise Gift Boxes 🎁</h2>
        <p className="mt-3 text-sky-600/80">
          Click each box to reveal a hidden surprise made just for you, Aizah!
        </p>
      </div>
      <div className="grid grid-cols-2 place-items-center gap-10 sm:grid-cols-3">
        {GIFTS.map((gift, idx) => (
          <GiftBox key={idx} gift={gift} />
        ))}
      </div>
    </section>
  );
}
