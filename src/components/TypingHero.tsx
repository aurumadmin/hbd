import { useEffect, useState } from "react";

const LINES = [
  "Happy Birthday, Aizah! 🎉",
  "You are... a ray of pure sunshine ☀️",
  "The best person... I've ever known 💙",
  "I hope... today is as amazing as you are 🎂",
  "May all your dreams come true this year ✨",
];

export default function TypingHero() {
  const [lineIndex, setLineIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    const currentLine = LINES[lineIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (typing) {
      if (displayed.length < currentLine.length) {
        timeout = setTimeout(() => {
          setDisplayed(currentLine.slice(0, displayed.length + 1));
        }, 55);
      } else {
        timeout = setTimeout(() => setTyping(false), 1400);
      }
    } else {
      if (displayed.length > 0) {
        timeout = setTimeout(() => {
          setDisplayed(displayed.slice(0, -1));
        }, 25);
      } else {
        timeout = setTimeout(() => {
          setLineIndex((prev) => (prev + 1) % LINES.length);
          setTyping(true);
        }, 300);
      }
    }

    return () => clearTimeout(timeout);
  }, [displayed, typing, lineIndex]);

  return (
    <div className="flex min-h-[3.5rem] items-center justify-center px-4 text-center sm:min-h-[4.5rem]">
      <h2 className="font-[Poppins] text-xl font-semibold text-sky-800 drop-shadow-sm sm:text-3xl md:text-4xl">
        {displayed}
        <span className="ml-1 inline-block w-[2px] animate-pulse bg-sky-600 align-middle" style={{ height: "1em" }} />
      </h2>
    </div>
  );
}
