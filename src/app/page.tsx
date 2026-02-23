export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-purple-50 flex items-center justify-center px-4 py-16">
      <article className="max-w-2xl w-full">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="inline-block text-4xl mb-4">🌸</span>
          <h1 className="text-4xl font-bold text-rose-700 mb-2 tracking-tight">
            A Story of Two Hearts
          </h1>
          <p className="text-pink-400 text-sm uppercase tracking-widest font-medium">
            Kooki &amp; Kriti
          </p>
        </div>

        {/* Story Card */}
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl shadow-rose-100 p-8 md:p-12 space-y-8 border border-rose-100">

          {/* Scene 1 — First Day */}
          <section className="space-y-4">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-2xl">🎓</span>
              <h2 className="text-lg font-semibold text-rose-600 uppercase tracking-wide">
                The First Day
              </h2>
            </div>
            <p className="text-gray-700 leading-relaxed text-lg">
              The first day of college. Standing in the middle of the crowd was the shy but
              sweet-smiling boy{" "}
              <span className="font-semibold text-rose-500">Kooki</span> — whose image
              everyone compared him to{" "}
              <span className="italic text-rose-400">Jungkook</span>.
            </p>
            <p className="text-gray-700 leading-relaxed text-lg">
              On the other hand, the lively girl{" "}
              <span className="font-semibold text-purple-500">Kriti</span>, who brought
              dreams to the new city — whose confidence made many think she was as stylish
              and smart as{" "}
              <span className="italic text-purple-400">Kriti Sanon</span>.
            </p>
          </section>

          {/* Divider */}
          <div className="flex items-center gap-4">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-rose-200 to-transparent" />
            <span className="text-rose-300 text-xl">✦</span>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-rose-200 to-transparent" />
          </div>

          {/* Scene 2 — The Library */}
          <section className="space-y-4">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-2xl">📚</span>
              <h2 className="text-lg font-semibold text-rose-600 uppercase tracking-wide">
                The Library
              </h2>
            </div>
            <p className="text-gray-700 leading-relaxed text-lg">
              They first met in the library. While reaching for the same book, their hands
              touched.
            </p>

            {/* Dialogue */}
            <div className="bg-rose-50 rounded-2xl p-6 border border-rose-100 space-y-3">
              <div className="flex items-start gap-3">
                <span className="text-rose-400 font-bold text-sm mt-1">Kooki</span>
                <p className="text-gray-600 italic">&ldquo;Sorry!&rdquo;</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-purple-400 font-bold text-sm mt-1">Kriti</span>
                <p className="text-gray-600 italic">&ldquo;Sorry!&rdquo;</p>
              </div>
              <p className="text-gray-500 text-sm text-center pt-1">
                — they said together, and laughed. 😄
              </p>
            </div>
          </section>

          {/* Divider */}
          <div className="flex items-center gap-4">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-purple-200 to-transparent" />
            <span className="text-purple-300 text-xl">✦</span>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-purple-200 to-transparent" />
          </div>

          {/* Scene 3 — The Beginning */}
          <section className="space-y-4">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-2xl">☕</span>
              <h2 className="text-lg font-semibold text-rose-600 uppercase tracking-wide">
                The Beginning
              </h2>
            </div>
            <p className="text-gray-700 leading-relaxed text-lg">
              From that day on, small talk, coffee chats, and walks together after class
              began — two strangers slowly becoming something more.
            </p>
          </section>

          {/* Footer quote */}
          <div className="pt-4 text-center">
            <p className="text-rose-300 text-sm italic">
              &ldquo;Every great love story starts with a coincidence...&rdquo;
            </p>
          </div>
        </div>

        {/* Characters */}
        <div className="mt-8 grid grid-cols-2 gap-4">
          <div className="bg-white/70 rounded-2xl p-5 text-center border border-rose-100 shadow-sm">
            <div className="text-3xl mb-2">🌙</div>
            <h3 className="font-bold text-rose-600 text-lg">Kooki</h3>
            <p className="text-gray-500 text-sm mt-1">Shy, sweet-smiling</p>
            <p className="text-rose-300 text-xs mt-1 italic">Like Jungkook</p>
          </div>
          <div className="bg-white/70 rounded-2xl p-5 text-center border border-purple-100 shadow-sm">
            <div className="text-3xl mb-2">✨</div>
            <h3 className="font-bold text-purple-600 text-lg">Kriti</h3>
            <p className="text-gray-500 text-sm mt-1">Lively, confident</p>
            <p className="text-purple-300 text-xs mt-1 italic">Like Kriti Sanon</p>
          </div>
        </div>
      </article>
    </main>
  );
}
