"use client";

import React, { useState } from "react";

type StyleKey = "V" | "A" | "R" | "K";

const styles: Record<
  StyleKey,
  { name: string; jp: string; summary: string; tips: string[] }
> = {
  V: {
    name: "Visual",
    jp: "Shikaku — 視覚",
    summary:
      "Your child understands best through pictures, colors, diagrams, and seeing how things are laid out.",
    tips: [
      "Use mind maps, charts, and color-coded notes",
      "Show examples and videos before explaining in words",
      "Kanji & formulas stick better with drawings and flashcards",
    ],
  },
  A: {
    name: "Auditory",
    jp: "Chōkaku — 聴覚",
    summary:
      "Your child learns by listening, talking things through, and remembering how things sound.",
    tips: [
      "Explain concepts out loud and let them repeat in their own words",
      "Use songs, rhythms, and read-aloud for vocabulary",
      "Discussion and Q&A sessions work better than silent reading",
    ],
  },
  R: {
    name: "Reading / Writing",
    jp: "Dokusho — 読書",
    summary:
      "Your child learns through text — reading explanations, writing notes, and making lists.",
    tips: [
      "Give written summaries and structured notes",
      "Ask them to rewrite lessons in their own words",
      "Practice with worksheets, essays, and written quizzes",
    ],
  },
  K: {
    name: "Kinesthetic",
    jp: "Taikan — 体感",
    summary:
      "Your child learns by doing — hands-on practice, movement, and real-life examples.",
    tips: [
      "Use experiments, building, role-play, and real objects",
      "Keep sessions active with short breaks and movement",
      "Connect each topic to a real-life situation they can try",
    ],
  },
};

const questions: { q: string; options: { text: string; style: StyleKey }[] }[] = [
  {
    q: "When learning something new, my child prefers to…",
    options: [
      { text: "Look at pictures or watch a video", style: "V" },
      { text: "Have someone explain it out loud", style: "A" },
      { text: "Read the instructions or a book", style: "R" },
      { text: "Try it directly with their hands", style: "K" },
    ],
  },
  {
    q: "When remembering a phone number or a new word, my child…",
    options: [
      { text: "Says it out loud several times", style: "A" },
      { text: "Taps, counts on fingers, or moves while memorizing", style: "K" },
      { text: "Pictures how it looks", style: "V" },
      { text: "Writes it down", style: "R" },
    ],
  },
  {
    q: "In their free time, my child usually enjoys…",
    options: [
      { text: "Reading comics, stories, or writing", style: "R" },
      { text: "Drawing, coloring, or watching videos", style: "V" },
      { text: "Playing sports, building, or crafting", style: "K" },
      { text: "Listening to music, singing, or chatting", style: "A" },
    ],
  },
  {
    q: "When giving directions to a place, my child would…",
    options: [
      { text: "Walk there and show you", style: "K" },
      { text: "Write down the directions", style: "R" },
      { text: "Explain it verbally step by step", style: "A" },
      { text: "Draw a simple map", style: "V" },
    ],
  },
  {
    q: "During class, my child is most easily distracted by…",
    options: [
      { text: "Noise or people talking", style: "A" },
      { text: "Explanations without notes to follow", style: "R" },
      { text: "Having to sit still for too long", style: "K" },
      { text: "Messy surroundings or things moving around", style: "V" },
    ],
  },
  {
    q: "When assembling a new toy or kit, my child…",
    options: [
      { text: "Looks at the pictures in the manual", style: "V" },
      { text: "Starts putting it together right away", style: "K" },
      { text: "Reads the manual step by step", style: "R" },
      { text: "Asks someone to explain how it works", style: "A" },
    ],
  },
  {
    q: "When telling a story about their day, my child…",
    options: [
      { text: "Acts it out with gestures and movement", style: "K" },
      { text: "Retells conversations and sounds", style: "A" },
      { text: "Describes what things looked like in detail", style: "V" },
      { text: "Prefers writing it in a diary or message", style: "R" },
    ],
  },
  {
    q: "To prepare for a test, my child likes to…",
    options: [
      { text: "Re-read notes and summaries", style: "R" },
      { text: "Practice problems and do exercises", style: "K" },
      { text: "Use highlighters, charts, and diagrams", style: "V" },
      { text: "Study with friends or be quizzed out loud", style: "A" },
    ],
  },
  {
    q: "My child remembers people best by…",
    options: [
      { text: "Their voice or name", style: "A" },
      { text: "Their face and appearance", style: "V" },
      { text: "Their written name or what they wrote", style: "R" },
      { text: "What they did together", style: "K" },
    ],
  },
  {
    q: "When a lesson is hard, what helps my child most?",
    options: [
      { text: "Trying it with real objects or practice", style: "K" },
      { text: "A clear picture or example on the board", style: "V" },
      { text: "Hearing it explained again in a different way", style: "A" },
      { text: "Reading a simpler written explanation", style: "R" },
    ],
  },
  {
    q: "When bored, my child tends to…",
    options: [
      { text: "Read anything nearby", style: "R" },
      { text: "Hum, talk, or make sounds", style: "A" },
      { text: "Fidget, tap, or walk around", style: "K" },
      { text: "Doodle or stare at things around them", style: "V" },
    ],
  },
  {
    q: "The kind of teacher my child likes most is one who…",
    options: [
      { text: "Uses slides, pictures, and visual aids", style: "V" },
      { text: "Gives good notes and reading material", style: "R" },
      { text: "Makes class active with games and practice", style: "K" },
      { text: "Tells stories and explains clearly", style: "A" },
    ],
  },
];

const order: StyleKey[] = ["V", "A", "R", "K"];

export default function LearningStyle() {
  const [stage, setStage] = useState<"quiz" | "result">("quiz");
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<(StyleKey | null)[]>(
    Array(questions.length).fill(null)
  );

  const choose = (style: StyleKey) => {
    const next = [...answers];
    next[current] = style;
    setAnswers(next);
    if (current < questions.length - 1) {
      setCurrent(current + 1);
    } else {
      setStage("result");
    }
  };

  const restart = () => {
    setAnswers(Array(questions.length).fill(null));
    setCurrent(0);
    setStage("quiz");
  };

  const scores = order.reduce(
    (acc, k) => ({ ...acc, [k]: answers.filter((a) => a === k).length }),
    {} as Record<StyleKey, number>
  );
  const total = questions.length;
  const max = Math.max(...order.map((k) => scores[k]));
  const dominant = order.filter((k) => scores[k] === max && max > 0);

  return (
    <section
      id="learning-style"
      className="py-20 px-8 md:px-[5%] bg-[#151515] scroll-mt-24"
    >
      <div className="max-w-4xl mx-auto">
        <div className="mb-12 text-center">
          <span className="text-[#E52B2B] text-sm tracking-widest uppercase font-semibold">
            Free Diagnostic
          </span>
          <h2 className="text-4xl md:text-5xl font-bold uppercase tracking-wider mt-2">
            Learning Style <span className="text-[#E52B2B]">Check</span>
          </h2>
          <p className="text-[#888888] mt-4 max-w-2xl mx-auto leading-relaxed">
            Every child learns differently. Answer {total} quick questions about
            your child — pick A, B, C, or D — and at the end you&apos;ll see how
            your child learns best.
          </p>
        </div>

        <div className="bg-[#242424] border border-[#333333] border-t-4 border-t-[#E52B2B] p-8 md:p-12">
          {stage === "quiz" && (
            <div className="flex flex-col gap-8">
              <div>
                <div className="flex justify-between text-xs uppercase tracking-widest text-[#888888] mb-3">
                  <span>
                    Question {current + 1} / {total}
                  </span>
                  <span>{Math.round((current / total) * 100)}%</span>
                </div>
                <div className="h-1 bg-[#333333]">
                  <div
                    className="h-1 bg-[#E52B2B] transition-all duration-300"
                    style={{ width: `${(current / total) * 100}%` }}
                  />
                </div>
              </div>

              <h3 className="text-2xl md:text-3xl font-bold text-white leading-snug">
                {questions[current].q}
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {questions[current].options.map((opt, i) => {
                  const selected = answers[current] === opt.style;
                  return (
                    <button
                      key={i}
                      onClick={() => choose(opt.style)}
                      className={`text-left p-5 border transition-colors flex gap-4 items-start ${
                        selected
                          ? "border-[#E52B2B] bg-[#E52B2B]/10"
                          : "border-[#333333] hover:border-[#E52B2B]"
                      }`}
                    >
                      <span className="text-[#E52B2B] font-bold shrink-0">
                        {String.fromCharCode(65 + i)}
                      </span>
                      <span className="text-white">{opt.text}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex justify-between">
                <button
                  onClick={() => setCurrent(Math.max(0, current - 1))}
                  disabled={current === 0}
                  className="text-sm font-semibold uppercase tracking-wider text-[#888888] hover:text-white disabled:opacity-30 disabled:hover:text-[#888888] transition-colors"
                >
                  ← Back
                </button>
                <button
                  onClick={restart}
                  className="text-sm font-semibold uppercase tracking-wider text-[#888888] hover:text-white transition-colors"
                >
                  Restart
                </button>
              </div>
            </div>
          )}

          {stage === "result" && (
            <div className="flex flex-col gap-10">
              <div className="text-center">
                <span className="text-xs uppercase tracking-widest text-[#888888]">
                  Your child&apos;s dominant learning style
                </span>
                <h3 className="text-4xl md:text-5xl font-bold uppercase tracking-wider mt-2 text-[#E52B2B]">
                  {dominant.map((k) => styles[k].name).join(" + ")}
                </h3>
                {dominant.length > 1 && (
                  <p className="text-[#888888] text-sm mt-2">
                    A multimodal learner — combining these styles works best.
                  </p>
                )}
              </div>

              <div
                className={`grid grid-cols-1 gap-6 ${
                  dominant.length > 1 ? "md:grid-cols-2" : ""
                }`}
              >
                {dominant.map((k) => (
                  <div key={k} className="border border-[#333333] p-6">
                    <span className="text-[#E52B2B] text-xs tracking-widest uppercase font-semibold">
                      {styles[k].jp}
                    </span>
                    <h4 className="text-xl font-bold uppercase tracking-wider text-white mt-1">
                      {styles[k].name} Learner
                    </h4>
                    <p className="text-[#888888] leading-relaxed mt-3 text-sm">
                      {styles[k].summary}
                    </p>
                    <ul className="mt-4 space-y-2">
                      {styles[k].tips.map((tip) => (
                        <li key={tip} className="flex gap-3 text-sm text-white">
                          <span className="text-[#E52B2B] font-bold">—</span>
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="border-t border-[#333333] pt-8 flex flex-col md:flex-row items-center justify-between gap-6">
                <p className="text-[#888888] text-sm leading-relaxed max-w-md text-center md:text-left">
                  Every Wisdom Echo class is adapted to how each student learns.
                  Share this result in a free consultation and we&apos;ll plan
                  the right approach together.
                </p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href="#contact"
                    className="bg-[#E52B2B] hover:bg-[#c41e1e] text-white px-8 py-4 font-bold uppercase tracking-wider transition-colors text-center text-sm"
                  >
                    Book Consultation
                  </a>
                  <button
                    onClick={restart}
                    className="border-2 border-[#888888] hover:border-white hover:text-white text-[#888888] px-8 py-4 font-bold uppercase tracking-wider transition-colors text-sm"
                  >
                    Retake
                  </button>
                </div>
              </div>

              <p className="text-[#555555] text-xs text-center">
                This check is a simple guide, not a psychological assessment.
                Most children use a mix of learning styles.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
