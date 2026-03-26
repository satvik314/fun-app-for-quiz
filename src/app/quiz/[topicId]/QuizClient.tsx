"use client";

import { useState } from "react";
import Link from "next/link";
import type { Topic } from "@/data/quizzes";

export default function QuizClient({ topic }: { topic: Topic }) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [answers, setAnswers] = useState<(number | null)[]>([]);

  const question = topic.questions[currentQuestion];
  const total = topic.questions.length;
  const progress = ((currentQuestion + (finished ? 1 : 0)) / total) * 100;

  function handleSelect(index: number) {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(index);
    setShowExplanation(true);
    if (index === question.correctIndex) {
      setScore((s) => s + 1);
    }
    setAnswers((prev) => [...prev, index]);
  }

  function handleNext() {
    if (currentQuestion + 1 >= total) {
      setFinished(true);
    } else {
      setCurrentQuestion((q) => q + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    }
  }

  function handleRestart() {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowExplanation(false);
    setScore(0);
    setFinished(false);
    setAnswers([]);
  }

  if (finished) {
    const percentage = Math.round((score / total) * 100);
    let message = "Keep practicing!";
    if (percentage === 100) message = "Perfect score! You're a master!";
    else if (percentage >= 80) message = "Excellent work!";
    else if (percentage >= 60) message = "Good job! Room to grow.";

    return (
      <main className="min-h-screen flex items-center justify-center px-4">
        <div className="max-w-md w-full text-center">
          <span className="text-6xl block mb-4">{topic.emoji}</span>
          <h1 className="text-3xl font-bold text-white mb-2">{topic.name}</h1>
          <p className="text-slate-400 mb-8">Quiz Complete!</p>

          <div className="bg-slate-800/80 rounded-2xl p-8 border border-slate-700/50 mb-6">
            <div className="text-6xl font-extrabold bg-gradient-to-r from-yellow-300 to-pink-400 bg-clip-text text-transparent mb-2">
              {score}/{total}
            </div>
            <p className="text-slate-300 text-lg mb-1">{percentage}% correct</p>
            <p className="text-slate-400">{message}</p>
          </div>

          {/* Review answers */}
          <div className="bg-slate-800/50 rounded-2xl p-6 border border-slate-700/50 mb-6 text-left">
            <h3 className="text-sm font-semibold text-slate-300 mb-4 uppercase tracking-wider">
              Review
            </h3>
            {topic.questions.map((q, i) => {
              const userAnswer = answers[i];
              const isCorrect = userAnswer === q.correctIndex;
              return (
                <div
                  key={i}
                  className="mb-4 last:mb-0 pb-4 last:pb-0 border-b border-slate-700/50 last:border-0"
                >
                  <p className="text-sm text-slate-300 mb-1">
                    <span className={isCorrect ? "text-green-400" : "text-red-400"}>
                      {isCorrect ? "✓" : "✗"}
                    </span>{" "}
                    {q.question}
                  </p>
                  {!isCorrect && (
                    <p className="text-xs text-slate-500">
                      Correct: {q.options[q.correctIndex]}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          <div className="flex gap-3 justify-center">
            <button
              onClick={handleRestart}
              className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-medium transition-colors"
            >
              Try Again
            </button>
            <Link
              href="/"
              className="px-6 py-3 border border-slate-600 hover:border-slate-500 text-slate-300 rounded-xl font-medium transition-colors"
            >
              All Topics
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="px-4 py-4 border-b border-slate-800">
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <Link
            href="/"
            className="text-slate-400 hover:text-slate-200 transition-colors text-sm"
          >
            ← Back
          </Link>
          <div className="flex items-center gap-2">
            <span className="text-lg">{topic.emoji}</span>
            <span className="text-sm font-medium text-slate-300">
              {topic.name}
            </span>
          </div>
          <span className="text-sm text-slate-500">
            {currentQuestion + 1}/{total}
          </span>
        </div>
      </header>

      {/* Progress bar */}
      <div className="w-full bg-slate-800 h-1">
        <div
          className={`h-full bg-gradient-to-r ${topic.color} transition-all duration-500 ease-out`}
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Quiz content */}
      <div className="flex-1 flex items-center justify-center px-4 py-8">
        <div className="max-w-2xl w-full">
          <h2 className="text-2xl font-bold text-white mb-8 leading-relaxed">
            {question.question}
          </h2>

          <div className="space-y-3 mb-8">
            {question.options.map((option, index) => {
              let classes =
                "w-full text-left p-4 rounded-xl border transition-all duration-200 ";

              if (selectedAnswer === null) {
                classes +=
                  "border-slate-700 bg-slate-800/50 hover:border-slate-500 hover:bg-slate-800 text-slate-200 cursor-pointer";
              } else if (index === question.correctIndex) {
                classes +=
                  "border-green-500/50 bg-green-500/10 text-green-300";
              } else if (index === selectedAnswer) {
                classes += "border-red-500/50 bg-red-500/10 text-red-300";
              } else {
                classes +=
                  "border-slate-700/50 bg-slate-800/30 text-slate-500";
              }

              return (
                <button
                  key={index}
                  onClick={() => handleSelect(index)}
                  className={classes}
                >
                  <span className="text-xs text-slate-500 mr-3 font-mono">
                    {String.fromCharCode(65 + index)}
                  </span>
                  {option}
                </button>
              );
            })}
          </div>

          {/* Explanation */}
          {showExplanation && (
            <div className="bg-slate-800/80 border border-slate-700/50 rounded-xl p-5 mb-6 animate-[fadeIn_0.3s_ease-out]">
              <p className="text-sm font-semibold text-indigo-400 mb-1">
                {selectedAnswer === question.correctIndex
                  ? "Correct!"
                  : "Not quite!"}
              </p>
              <p className="text-sm text-slate-300 leading-relaxed">
                {question.explanation}
              </p>
            </div>
          )}

          {/* Next button */}
          {selectedAnswer !== null && (
            <button
              onClick={handleNext}
              className={`w-full py-3 rounded-xl font-medium text-white bg-gradient-to-r ${topic.color} hover:opacity-90 transition-opacity`}
            >
              {currentQuestion + 1 >= total ? "See Results" : "Next Question"}
            </button>
          )}
        </div>
      </div>
    </main>
  );
}
