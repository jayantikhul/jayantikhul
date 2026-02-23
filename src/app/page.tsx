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

          {/* Divider */}
          <div className="flex items-center gap-4">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-rose-200 to-transparent" />
            <span className="text-rose-300 text-xl">✦</span>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-rose-200 to-transparent" />
          </div>

          {/* Scene 4 — Their Nature */}
          <section className="space-y-4">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-2xl">🌿</span>
              <h2 className="text-lg font-semibold text-rose-600 uppercase tracking-wide">
                Two Different Souls
              </h2>
            </div>
            <p className="text-gray-700 leading-relaxed text-lg">
              <span className="font-semibold text-rose-500">Kooki</span> was quiet, but caring.{" "}
              <span className="font-semibold text-purple-500">Kriti</span> was fickle, but very sincere.
            </p>
          </section>

          {/* Divider */}
          <div className="flex items-center gap-4">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-purple-200 to-transparent" />
            <span className="text-purple-300 text-xl">✦</span>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-purple-200 to-transparent" />
          </div>

          {/* Scene 5 — Rainy Afternoon */}
          <section className="space-y-4">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-2xl">🌧️</span>
              <h2 className="text-lg font-semibold text-rose-600 uppercase tracking-wide">
                A Rainy Afternoon
              </h2>
            </div>
            <p className="text-gray-700 leading-relaxed text-lg">
              One rainy afternoon, Kriti said in a sad voice,
            </p>

            {/* Dialogue */}
            <div className="bg-purple-50 rounded-2xl p-6 border border-purple-100 space-y-4">
              <div className="flex items-start gap-3">
                <span className="text-purple-400 font-bold text-sm mt-1">Kriti</span>
                <p className="text-gray-600 italic">
                  &ldquo;What if you ever forget me?&rdquo;
                </p>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-rose-400 font-bold text-sm mt-1">Kooki</span>
                <p className="text-gray-600 italic">
                  &ldquo;I will forget you only if I forget to breathe.&rdquo;
                </p>
              </div>
            </div>
          </section>

          {/* Divider */}
          <div className="flex items-center gap-4">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-rose-200 to-transparent" />
            <span className="text-rose-300 text-xl">✦</span>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-rose-200 to-transparent" />
          </div>

          {/* Scene 6 — Distance */}
          <section className="space-y-4">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-2xl">🏙️</span>
              <h2 className="text-lg font-semibold text-rose-600 uppercase tracking-wide">
                Miles Apart, Hearts Together
              </h2>
            </div>
            <p className="text-gray-700 leading-relaxed text-lg">
              Time passed. College ended. The reality of life set in. Kooki moved to another city
              for a job. Distance tried to build a wall between them, but daily video calls, short
              letters and &ldquo;miss you&rdquo; messages broke that wall.
            </p>

            {/* Distance icons */}
            <div className="flex items-center justify-center gap-4 py-2">
              <span className="text-2xl">📹</span>
              <span className="text-rose-300 text-sm">·</span>
              <span className="text-2xl">✉️</span>
              <span className="text-rose-300 text-sm">·</span>
              <span className="text-2xl">💬</span>
            </div>
          </section>

          {/* Divider */}
          <div className="flex items-center gap-4">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-purple-200 to-transparent" />
            <span className="text-purple-300 text-xl">✦</span>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-purple-200 to-transparent" />
          </div>

          {/* Scene 7 — The Proposal */}
          <section className="space-y-4">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-2xl">💍</span>
              <h2 className="text-lg font-semibold text-rose-600 uppercase tracking-wide">
                The Question
              </h2>
            </div>
            <p className="text-gray-700 leading-relaxed text-lg">
              A year later, one evening on Kriti&rsquo;s birthday, the doorbell suddenly rang.
              As soon as she opened the door, Kooki was there — a red rose in his hand.
            </p>

            {/* Proposal dialogue */}
            <div className="bg-rose-50 rounded-2xl p-6 border border-rose-100 space-y-4">
              <div className="flex items-start gap-3">
                <span className="text-rose-400 font-bold text-sm mt-1">Kooki</span>
                <p className="text-gray-600 italic">
                  &ldquo;Will you marry me?&rdquo;
                </p>
              </div>
              <div className="flex items-start gap-3">
                <span className="text-purple-400 font-bold text-sm mt-1">Kriti</span>
                <p className="text-gray-600 italic">
                  &ldquo;Yes.&rdquo; 💍
                </p>
              </div>
              <p className="text-gray-500 text-sm text-center pt-1">
                — Kriti&rsquo;s eyes welled up. She just said, &ldquo;Yes.&rdquo;
              </p>
            </div>
          </section>

          {/* Divider */}
          <div className="flex items-center gap-4">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-rose-200 to-transparent" />
            <span className="text-rose-300 text-xl">✦</span>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-rose-200 to-transparent" />
          </div>

          {/* Scene 8 — Married Life */}
          <section className="space-y-4">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-2xl">🏠</span>
              <h2 className="text-lg font-semibold text-rose-600 uppercase tracking-wide">
                Small Joys
              </h2>
            </div>
            <p className="text-gray-700 leading-relaxed text-lg">
              After marriage, their life was full of small joys — cooking together in the kitchen,
              watching movies late at night, suddenly standing on the roof and getting drenched in
              the rain.
            </p>
            <p className="text-gray-700 leading-relaxed text-lg">
              Kooki would occasionally play the guitar and sing, and Kriti would listen, fascinated.
            </p>

            {/* Life icons */}
            <div className="flex items-center justify-center gap-4 py-2">
              <span className="text-2xl">🍳</span>
              <span className="text-rose-300 text-sm">·</span>
              <span className="text-2xl">🎬</span>
              <span className="text-rose-300 text-sm">·</span>
              <span className="text-2xl">🌧️</span>
              <span className="text-rose-300 text-sm">·</span>
              <span className="text-2xl">🎸</span>
            </div>
          </section>

          {/* Divider */}
          <div className="flex items-center gap-4">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-purple-200 to-transparent" />
            <span className="text-purple-300 text-xl">✦</span>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-purple-200 to-transparent" />
          </div>

          {/* Scene 9 — Imperfect but Real */}
          <section className="space-y-4">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-2xl">❤️</span>
              <h2 className="text-lg font-semibold text-rose-600 uppercase tracking-wide">
                Not Perfect, But Real
              </h2>
            </div>
            <p className="text-gray-700 leading-relaxed text-lg">
              Their love was not perfect — there would be fights, there would be arrogance.
            </p>
            <p className="text-gray-700 leading-relaxed text-lg">
              But every night would end with &ldquo;I love you.&rdquo;
            </p>

            {/* Closing sentiment */}
            <div className="bg-gradient-to-r from-rose-50 to-purple-50 rounded-2xl p-6 border border-rose-100 text-center">
              <p className="text-rose-500 font-semibold text-lg italic">
                &ldquo;I love you.&rdquo;
              </p>
              <p className="text-gray-400 text-sm mt-2">— every single night</p>
            </div>
          </section>

          {/* Divider */}
          <div className="flex items-center gap-4">
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-rose-200 to-transparent" />
            <span className="text-rose-300 text-xl">✦</span>
            <div className="flex-1 h-px bg-gradient-to-r from-transparent via-rose-200 to-transparent" />
          </div>

          {/* Scene 10 — The Realisation */}
          <section className="space-y-4">
            <div className="flex items-center gap-3 mb-2">
              <span className="text-2xl">🌱</span>
              <h2 className="text-lg font-semibold text-rose-600 uppercase tracking-wide">
                The Realisation
              </h2>
            </div>

            {/* Poem */}
            <div className="bg-gradient-to-br from-rose-50 via-pink-50 to-purple-50 rounded-2xl p-8 border border-rose-100 text-center space-y-3">
              <p className="text-gray-700 leading-relaxed text-lg italic">
                Finally, they understood —
              </p>
              <p className="text-gray-700 leading-relaxed text-lg italic">
                Love is not just about romance,
              </p>
              <p className="text-gray-700 leading-relaxed text-lg italic">
                Love is about being by each other&rsquo;s side,
              </p>
              <p className="text-rose-500 font-semibold leading-relaxed text-lg italic">
                It grows deeper as the days go by.
              </p>
            </div>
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
            <p className="text-gray-500 text-sm mt-1">Quiet, but caring</p>
            <p className="text-rose-300 text-xs mt-1 italic">Like Jungkook</p>
          </div>
          <div className="bg-white/70 rounded-2xl p-5 text-center border border-purple-100 shadow-sm">
            <div className="text-3xl mb-2">✨</div>
            <h3 className="font-bold text-purple-600 text-lg">Kriti</h3>
            <p className="text-gray-500 text-sm mt-1">Fickle, but sincere</p>
            <p className="text-purple-300 text-xs mt-1 italic">Like Kriti Sanon</p>
          </div>
        </div>
      </article>
    </main>
  );
}
