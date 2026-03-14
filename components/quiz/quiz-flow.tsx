"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { QuizProgressBar } from "./progress-bar";
import { QuestionCard } from "./question-card";
import type { VerticalConfig, QuizQuestion } from "@/lib/content/models";
import { buildResultsUrl } from "@/lib/state/quiz-state";
import type { QuizAnswers } from "@/lib/state/quiz-state";
import { track } from "@/lib/analytics/track";

interface QuizFlowProps {
  config: VerticalConfig;
}

function getVisibleQuestions(
  questions: QuizQuestion[],
  answers: QuizAnswers
): QuizQuestion[] {
  const visible: QuizQuestion[] = [];
  for (const q of questions) {
    if (q.skipCondition?.(answers)) continue;
    visible.push(q);
  }
  return visible;
}

export function QuizFlow({ config }: QuizFlowProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [answers, setAnswers] = useState<QuizAnswers>(() => {
    const a: QuizAnswers = {};
    for (const [k, v] of searchParams.entries()) {
      const num = Number(v);
      a[k] = Number.isNaN(num) ? v : num;
    }
    return a;
  });
  const [currentIndex, setCurrentIndex] = useState(0);

  const questions = config.questions;
  const visibleQuestions = getVisibleQuestions(questions, answers);
  const currentQuestion = visibleQuestions[currentIndex];
  const isLastQuestion = currentIndex === visibleQuestions.length - 1;

  useEffect(() => {
    track("quiz_started", { model: config.slug });
  }, [config.slug]);

  const updateAnswer = useCallback(
    (qId: string, value: string | number | Record<string, number>) => {
      setAnswers((prev) => {
        const next = { ...prev };
        if (typeof value === "object" && value !== null) {
          for (const [k, v] of Object.entries(value)) {
            next[k] = v;
          }
        } else {
          next[qId] = value;
        }
        return next;
      });
    },
    []
  );

  const getCurrentValue = useCallback(
    (q: QuizQuestion): string | number | Record<string, number> | undefined => {
      if (q.type === "paired" && q.fields) {
        const obj: Record<string, number> = {};
        for (const f of q.fields) {
          const v = answers[f.key];
          obj[f.key] = typeof v === "number" ? v : 0;
        }
        return obj;
      }
      const v = answers[q.id];
      return v;
    },
    [answers]
  );

  const canProceed = useCallback(
    (q: QuizQuestion, val: string | number | Record<string, number> | undefined): boolean => {
      if (val === undefined || val === "") return false;
      if (q.type === "paired" && typeof val === "object") {
        return Object.values(val).every((v) => v > 0);
      }
      if (q.type === "option") return true;
      if (q.type === "numeric" || q.type === "slider") {
        return typeof val === "number" && !Number.isNaN(val);
      }
      return true;
    },
    []
  );

  const handleNext = useCallback(() => {
    if (!currentQuestion) return;

    const val = getCurrentValue(currentQuestion);
    if (!canProceed(currentQuestion, val)) return;

    track("quiz_question_answered", {
      model: config.slug,
      questionNumber: currentIndex + 1,
      answer: typeof val === "object" ? JSON.stringify(val) : val,
    });

    if (isLastQuestion) {
      const finalAnswers: QuizAnswers = { ...answers };
      if (typeof val === "object" && val !== null) {
        for (const [k, v] of Object.entries(val)) {
          finalAnswers[k] = v;
        }
      } else {
        finalAnswers[currentQuestion.id] = val as string | number;
      }
      // Fill defaults for skipped questions
      for (const q of questions) {
        if (q.skipCondition?.(finalAnswers)) {
          const def = q.skipDefault ?? q.default;
          if (typeof def === "number") {
            finalAnswers[q.id] = def;
          }
        }
      }
      track("quiz_completed", {
        model: config.slug,
        motivation: finalAnswers.q1,
        q2Answer: finalAnswers.q2,
        q4Answer: finalAnswers.q4,
        q6Answer: finalAnswers.q6,
      });
      router.push(buildResultsUrl(config.slug, finalAnswers));
      return;
    }

    setCurrentIndex((i) => i + 1);
    const nextAnswers = { ...answers };
    if (typeof val === "object" && val !== null) {
      for (const [k, v] of Object.entries(val)) {
        nextAnswers[k] = v;
      }
    } else {
      nextAnswers[currentQuestion.id] = val as string | number;
    }
    setAnswers(nextAnswers);
    const query = new URLSearchParams(
      Object.fromEntries(
        Object.entries(nextAnswers).map(([k, v]) => [k, String(v)])
      )
    );
    router.replace(`/quiz/${config.slug}?${query.toString()}`, { scroll: false });
  }, [
    currentQuestion,
    currentIndex,
    isLastQuestion,
    answers,
    config.slug,
    getCurrentValue,
    canProceed,
    router,
  ]);

  const handleBack = useCallback(() => {
    if (currentIndex === 0) {
      router.push("/#models");
      return;
    }
    setCurrentIndex((i) => i - 1);
  }, [currentIndex, router]);

  const handleChange = useCallback(
    (value: string | number | Record<string, number>) => {
      if (!currentQuestion) return;
      updateAnswer(currentQuestion.id, value);
      const nextAnswers = { ...answers };
      if (typeof value === "object" && value !== null) {
        for (const [k, v] of Object.entries(value)) {
          nextAnswers[k] = v;
        }
      } else {
        nextAnswers[currentQuestion.id] = value;
      }
      setAnswers(nextAnswers);
      const query = new URLSearchParams(
        Object.fromEntries(
          Object.entries(nextAnswers).map(([k, v]) => [k, String(v)])
        )
      );
      router.replace(`/quiz/${config.slug}?${query.toString()}`, { scroll: false });
    },
    [currentQuestion, answers, config.slug, updateAnswer, router]
  );

  if (!currentQuestion) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16">
        <p className="text-slate-600">No questions available.</p>
        <Button asChild className="mt-4">
          <Link href="/">Back to home</Link>
        </Button>
      </div>
    );
  }

  const currentValue = getCurrentValue(currentQuestion);

  return (
    <div className="mx-auto max-w-2xl px-4 py-8">
      <QuizProgressBar
        current={currentIndex + 1}
        total={visibleQuestions.length}
      />
      <div className="mt-8">
        <QuestionCard
          question={currentQuestion}
          value={currentValue}
          onChange={handleChange}
          onNext={handleNext}
          onBack={handleBack}
          canProceed={canProceed(currentQuestion, currentValue)}
        />
      </div>
    </div>
  );
}
