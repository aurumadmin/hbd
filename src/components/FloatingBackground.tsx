const ITEMS = ["🎈", "✨", "🎉", "🩵", "⭐", "🎂", "🦋", "💙"];

function randomBetween(min: number, max: number) {
  return Math.random() * (max - min) + min;
}

export default function FloatingBackground() {
  const elements = Array.from({ length: 22 }).map((_, i) => {
    const emoji = ITEMS[i % ITEMS.length];
    const left = randomBetween(0, 100);
    const duration = randomBetween(10, 22);
    const delay = randomBetween(0, 10);
    const size = randomBetween(1.2, 2.4);
    return { emoji, left, duration, delay, size, id: i };
  });

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {elements.map((el) => (
        <span
          key={el.id}
          className="absolute bottom-[-10%] animate-float opacity-70"
          style={{
            left: `${el.left}%`,
            fontSize: `${el.size}rem`,
            animationDuration: `${el.duration}s`,
            animationDelay: `${el.delay}s`,
          }}
        >
          {el.emoji}
        </span>
      ))}
    </div>
  );
}
