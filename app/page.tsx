"use client";

import { useState } from "react";
import Image from "next/image";

type PersonalityId = "bold" | "sweet" | "social" | "artisan";

interface Personality {
  id: PersonalityId;
  name: string;
  coffee: string;
  tagline: string;
  image: string;
  description: string;
}

interface Answer {
  text: string;
  emoji: string;
  personality: PersonalityId;
}

interface Question {
  question: string;
  answers: Answer[];
}

const personalities: Personality[] = [
  {
    id: "bold",
    name: "Bold Adventurer",
    coffee: "Double Espresso",
    tagline: "You live for intensity.",
    image: "/espresso.jpg",
    description:
      "You tackle life head-on and you want your coffee to do the same. No fluff, no fuss — just pure, focused energy to fuel whatever's next.",
  },
  {
    id: "sweet",
    name: "Sweet Enthusiast",
    coffee: "Caramel Latte",
    tagline: "Life's too short for bitter.",
    image: "/latte.jpg",
    description:
      "You find joy in the little pleasures and you believe coffee should be one of them. A little sweetness goes a long way, and you wouldn't have it any other way.",
  },
  {
    id: "social",
    name: "Social Butterfly",
    coffee: "Cappuccino",
    tagline: "Coffee is better with company.",
    image: "/cappuccino.jpg",
    description:
      "For you, coffee is an excuse to connect. The best cup is shared across a table with someone you love — or someone you just met.",
  },
  {
    id: "artisan",
    name: "Artisan Enthusiast",
    coffee: "Pour-Over, Single Origin",
    tagline: "You know what you like.",
    image: "/pour-over.jpg",
    description:
      "You've done the research. You have opinions about terroir. You appreciate the craft behind every cup and you're not afraid to ask where the beans are from.",
  },
];

const questions: Question[] = [
  {
    question: "How do you start your morning?",
    answers: [
      { text: "Up early, first one out the door", emoji: "⚡", personality: "bold" },
      { text: "Slow and cozy, easing into the day", emoji: "☀️", personality: "sweet" },
      { text: "Texting friends to make plans", emoji: "💬", personality: "social" },
      { text: "Reading or listening to a podcast", emoji: "📚", personality: "artisan" },
    ],
  },
  {
    question: "What's your ideal weekend?",
    answers: [
      { text: "Hiking, biking, or something active", emoji: "🏔️", personality: "bold" },
      { text: "Farmers market and a long brunch", emoji: "🌷", personality: "sweet" },
      { text: "Hosting friends for a backyard hangout", emoji: "🎉", personality: "social" },
      { text: "Exploring a new neighborhood solo", emoji: "🗺️", personality: "artisan" },
    ],
  },
  {
    question: "Pick a word that describes you:",
    answers: [
      { text: "Driven", emoji: "🎯", personality: "bold" },
      { text: "Warm", emoji: "🌸", personality: "sweet" },
      { text: "Energetic", emoji: "✨", personality: "social" },
      { text: "Thoughtful", emoji: "🧠", personality: "artisan" },
    ],
  },
  {
    question: "When trying something new, you...",
    answers: [
      { text: "Jump in without overthinking it", emoji: "🚀", personality: "bold" },
      { text: "Go in if it sounds fun and comforting", emoji: "🍮", personality: "sweet" },
      { text: "Drag a friend along for the ride", emoji: "🤝", personality: "social" },
      { text: "Research it thoroughly first", emoji: "🔍", personality: "artisan" },
    ],
  },
  {
    question: "Your perfect coffee shop moment:",
    answers: [
      { text: "Quick stop — in, out, moving on", emoji: "⏱️", personality: "bold" },
      { text: "Curled up with a warm drink and a book", emoji: "📖", personality: "sweet" },
      { text: "Catching up with a friend for hours", emoji: "💛", personality: "social" },
      { text: "Chatting with the barista about the roast", emoji: "☕", personality: "artisan" },
    ],
  },
];

type AppState = "intro" | "quiz" | "result";

export default function Home() {
  const [appState, setAppState] = useState<AppState>("intro");
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [tallies, setTallies] = useState<Record<PersonalityId, number>>({
    bold: 0,
    sweet: 0,
    social: 0,
    artisan: 0,
  });
  const [result, setResult] = useState<Personality | null>(null);

  function startQuiz() {
    setAppState("quiz");
    setCurrentQuestion(0);
    setTallies({ bold: 0, sweet: 0, social: 0, artisan: 0 });
    setResult(null);
  }

  function handleAnswer(personality: PersonalityId) {
    const newTallies = { ...tallies, [personality]: tallies[personality] + 1 };
    setTallies(newTallies);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      const winner = (Object.keys(newTallies) as PersonalityId[]).reduce((a, b) =>
        newTallies[a] >= newTallies[b] ? a : b
      );
      const personality = personalities.find((p) => p.id === winner)!;
      setResult(personality);
      setAppState("result");
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#2D1B0E] to-[#4A2C1A] flex flex-col items-center justify-center px-4 py-12">
      {/* Header */}
      <div className="mb-8 text-center">
        <p className="text-amber-400 text-sm font-medium tracking-widest uppercase">
          Basecamp Coffee
        </p>
      </div>

      {/* Intro Screen */}
      {appState === "intro" && (
        <div className="bg-[#FDF6EE] rounded-2xl shadow-xl max-w-md w-full p-8 text-center">
          <div className="text-5xl mb-4">☕</div>
          <h1 className="font-serif text-3xl font-bold text-[#2D1B0E] mb-3 leading-tight">
            What&apos;s Your Coffee Personality?
          </h1>
          <p className="text-[#6B4226] text-base leading-relaxed mb-8">
            Five quick questions. One perfect coffee match. Find the drink that fits who you actually are — not just what&apos;s on the menu.
          </p>
          <button
            onClick={startQuiz}
            className="w-full bg-amber-700 hover:bg-amber-800 text-white font-semibold py-3 px-6 rounded-xl transition-colors duration-200 text-base"
          >
            Start the Quiz
          </button>
          <p className="text-[#9C7A5A] text-xs mt-4">Takes about 1 minute</p>
        </div>
      )}

      {/* Quiz Screen */}
      {appState === "quiz" && (
        <div className="bg-[#FDF6EE] rounded-2xl shadow-xl max-w-md w-full p-8">
          {/* Progress */}
          <div className="mb-6">
            <div className="flex justify-between text-xs text-[#9C7A5A] mb-2">
              <span>Question {currentQuestion + 1} of {questions.length}</span>
              <span>{Math.round(((currentQuestion) / questions.length) * 100)}% done</span>
            </div>
            <div className="h-2 bg-[#EDD9C0] rounded-full overflow-hidden">
              <div
                className="h-full bg-amber-600 rounded-full transition-all duration-300"
                style={{ width: `${(currentQuestion / questions.length) * 100}%` }}
              />
            </div>
          </div>

          {/* Question */}
          <h2 className="font-serif text-xl font-bold text-[#2D1B0E] mb-6 leading-snug">
            {questions[currentQuestion].question}
          </h2>

          {/* Answers */}
          <div className="flex flex-col gap-3">
            {questions[currentQuestion].answers.map((answer, idx) => (
              <button
                key={idx}
                onClick={() => handleAnswer(answer.personality)}
                className="flex items-center gap-3 w-full text-left bg-white border border-[#E8D5BC] hover:border-amber-600 hover:translate-x-1 rounded-xl px-4 py-3 transition-all duration-200 group"
              >
                <span className="text-xl">{answer.emoji}</span>
                <span className="text-[#3D2010] text-sm font-medium group-hover:text-amber-800">
                  {answer.text}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Result Screen */}
      {appState === "result" && result && (
        <div className="bg-[#FDF6EE] rounded-2xl shadow-xl max-w-md w-full overflow-hidden">
          {/* Coffee Image */}
          <div className="relative w-full h-52 bg-[#EDD9C0]">
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-6xl">☕</span>
            </div>
            <Image
              src={result.image}
              alt={result.coffee}
              fill
              className="object-cover"
            />
          </div>

          <div className="p-8 text-center">
            <p className="text-amber-700 text-xs font-semibold tracking-widest uppercase mb-2">
              Your coffee personality
            </p>
            <h2 className="font-serif text-3xl font-bold text-[#2D1B0E] mb-2">
              You&apos;re a {result.name}!
            </h2>
            <p className="text-[#6B4226] text-base italic mb-4">&ldquo;{result.tagline}&rdquo;</p>
            <p className="text-[#5A3A1A] text-sm leading-relaxed mb-6">
              {result.description}
            </p>
            <div className="bg-amber-50 border border-amber-200 rounded-xl px-5 py-3 mb-6 inline-block">
              <p className="text-xs text-amber-700 uppercase tracking-wide font-semibold mb-0.5">Your drink</p>
              <p className="text-[#2D1B0E] font-serif font-bold text-lg">{result.coffee}</p>
            </div>

            <button
              onClick={startQuiz}
              className="w-full border border-[#C9A87C] text-[#6B4226] hover:bg-amber-50 font-medium py-3 px-6 rounded-xl transition-colors duration-200 text-sm"
            >
              Take it again
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
