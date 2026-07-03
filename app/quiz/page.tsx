"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import ProgressBar from "@/components/ProgressBar";
import OptionButton from "@/components/OptionButton";
import LoadingAnalysis from "@/components/LoadingAnalysis";
import { QUESTIONS } from "@/lib/mbti/questions";
import { calculateMbti } from "@/lib/mbti/calculate";
import { supabase, MBTI_RESULTS_TABLE } from "@/lib/supabase/client";
import { AnswerRecord } from "@/types/mbti";

const TRANSITION_MS = 280;
const MIN_ANALYSIS_MS = 1400;

export default function QuizPage() {
  const router = useRouter();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<AnswerRecord[]>([]);
  const [fading, setFading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const currentQuestion = QUESTIONS[currentIndex];
  const isLastQuestion = currentIndex === QUESTIONS.length - 1;

  const handleSelect = (letter: string) => {
    if (fading || submitting) return;

    const nextAnswers = [
      ...answers,
      { questionId: currentQuestion.id, axis: currentQuestion.axis, letter },
    ];

    setFading(true);

    setTimeout(async () => {
      if (isLastQuestion) {
        setSubmitting(true);
        const mbtiType = calculateMbti(nextAnswers);
        const start = Date.now();

        await supabase.from(MBTI_RESULTS_TABLE).insert({
          mbti_type: mbtiType,
          answers: nextAnswers,
        });

        const elapsed = Date.now() - start;
        const remaining = Math.max(0, MIN_ANALYSIS_MS - elapsed);
        setTimeout(() => {
          router.push(`/result/${mbtiType}`);
        }, remaining);
        return;
      }

      setAnswers(nextAnswers);
      setCurrentIndex((prev) => prev + 1);
      setFading(false);
    }, TRANSITION_MS);
  };

  if (submitting) {
    return <LoadingAnalysis />;
  }

  return (
    <main className="flex flex-1 flex-col gap-10">
      <ProgressBar current={currentIndex + 1} total={QUESTIONS.length} />

      <div
        className={`flex flex-1 flex-col justify-center gap-8 transition-opacity duration-300 ${
          fading ? "opacity-0" : "animate-fade-in opacity-100"
        }`}
      >
        <h2 className="text-center text-xl font-extrabold leading-relaxed text-slate-900 sm:text-2xl">
          {currentQuestion.question}
        </h2>

        <div className="flex flex-col gap-4">
          {currentQuestion.options.map((option, index) => (
            <OptionButton
              key={option.letter}
              label={String.fromCharCode(65 + index)}
              text={option.text}
              onClick={() => handleSelect(option.letter)}
              disabled={fading}
            />
          ))}
        </div>
      </div>
    </main>
  );
}
