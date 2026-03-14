"use client";

import { Progress } from "@/components/ui/progress";

interface QuizProgressBarProps {
  current: number;
  total: number;
}

export function QuizProgressBar({ current, total }: QuizProgressBarProps) {
  const value = total > 0 ? (current / total) * 100 : 0;
  return (
    <div className="w-full">
      <Progress value={value} className="h-2" />
      <p className="mt-2 text-sm text-slate-500">
        Question {current} of {total}
      </p>
    </div>
  );
}
