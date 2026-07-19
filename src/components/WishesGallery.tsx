const WISHES = [
  {
    icon: "🌸",
    title: "Sweet & Kind",
    text: "Your kindness makes the world a softer, brighter place for everyone around you.",
  },
  {
    icon: "🌟",
    title: "Truly Special",
    text: "There's honestly no one quite like you — today we celebrate the wonderful person you are.",
  },
  {
    icon: "🎶",
    title: "Full of Joy",
    text: "May your birthday be filled with music, laughter, and dancing until your feet hurt!",
  },
  {
    icon: "🌈",
    title: "Bright Future",
    text: "Here's to a year ahead full of new adventures, big wins, and endless happiness.",
  },
];

export default function WishesGallery() {
  return (
    <section className="relative z-10 mx-auto max-w-5xl px-6 py-16">
      <div className="mb-12 text-center">
        <h2 className="text-3xl font-bold text-sky-800 sm:text-4xl">💙 A Few Little Wishes 💙</h2>
        <p className="mt-3 text-sky-600/80">Just some of the many reasons we celebrate you today.</p>
      </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {WISHES.map((wish, idx) => (
          <div
            key={idx}
            className="group rounded-3xl border border-sky-100 bg-white/80 p-6 shadow-md shadow-sky-100 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-sky-200"
          >
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-200 to-blue-300 text-2xl shadow-inner transition-transform duration-300 group-hover:scale-110">
              {wish.icon}
            </div>
            <h3 className="mb-2 text-lg font-bold text-sky-700">{wish.title}</h3>
            <p className="text-sm leading-relaxed text-slate-600">{wish.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
