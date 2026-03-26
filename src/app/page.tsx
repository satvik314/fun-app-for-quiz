import Link from "next/link";
import { topics } from "@/data/quizzes";

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden py-20 px-4 text-center">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-900/50 via-purple-900/30 to-pink-900/50" />
        <div className="relative z-10 max-w-3xl mx-auto">
          <h1 className="text-5xl sm:text-6xl font-extrabold tracking-tight mb-4">
            <span className="bg-gradient-to-r from-yellow-300 via-pink-400 to-purple-400 bg-clip-text text-transparent">
              QuizSpark
            </span>
          </h1>
          <p className="text-xl text-slate-300 mb-2">
            Learn something new every day
          </p>
          <p className="text-slate-400 max-w-lg mx-auto">
            Pick a topic, take a quiz, and discover fascinating facts. Each quiz
            comes with explanations so you actually learn — not just guess.
          </p>
        </div>
      </section>

      {/* Topics Grid */}
      <section className="max-w-6xl mx-auto px-4 pb-20">
        <h2 className="text-2xl font-bold text-center mb-10 text-slate-200">
          Choose a Topic
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {topics.map((topic) => (
            <Link key={topic.id} href={`/quiz/${topic.id}`}>
              <div className="group relative rounded-2xl border border-slate-700/50 bg-slate-800/50 p-6 hover:border-slate-600 hover:bg-slate-800 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl cursor-pointer">
                <div
                  className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${topic.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}
                />
                <div className="relative z-10">
                  <span className="text-4xl mb-3 block">{topic.emoji}</span>
                  <h3 className="text-xl font-semibold text-white mb-1">
                    {topic.name}
                  </h3>
                  <p className="text-sm text-slate-400 mb-3">
                    {topic.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-500">
                      {topic.questions.length} questions
                    </span>
                    <span className="text-xs font-medium text-indigo-400 group-hover:text-indigo-300 transition-colors">
                      Start Quiz →
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
