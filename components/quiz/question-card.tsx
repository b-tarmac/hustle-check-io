"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import type { QuizQuestion } from "@/lib/content/models";
import { cn } from "@/lib/utils";

interface QuestionCardProps {
  question: QuizQuestion;
  value: string | number | Record<string, number> | undefined;
  onChange: (value: string | number | Record<string, number>) => void;
  onNext: () => void;
  onBack: () => void;
  canProceed: boolean;
}

export function QuestionCard({
  question,
  value,
  onChange,
  onNext,
  onBack,
  canProceed,
}: QuestionCardProps) {
  const handleOptionSelect = (optValue: string) => {
    onChange(optValue);
  };

  const handleNumericChange = (v: string) => {
    const num = Number(v);
    onChange(Number.isNaN(num) ? 0 : num);
  };

  const handleSliderChange = (v: number[]) => {
    onChange(v[0] ?? 0);
  };

  const handlePairedChange = (field: string, v: number) => {
    const current = (typeof value === "object" && value !== null
      ? value
      : {}) as Record<string, number>;
    onChange({ ...current, [field]: v });
  };

  return (
    <Card>
      <CardContent className="p-8">
        <h2 className="text-xl font-semibold text-slate-900">
          {question.question}
        </h2>

        <div className="mt-8">
          {question.type === "option" && question.options && (
            <div className="space-y-3">
              {question.options.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => handleOptionSelect(opt.value)}
                  className={cn(
                    "block w-full rounded-lg border p-4 text-left transition-colors",
                    value === opt.value
                      ? "border-indigo-600 bg-indigo-50 text-indigo-900"
                      : "border-slate-200 hover:border-slate-300 hover:bg-slate-50"
                  )}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          )}

          {question.type === "numeric" && (
            <Input
              type="number"
              min={question.min ?? 0}
              max={question.max ?? 1000000}
              value={typeof value === "number" ? value : ""}
              onChange={(e) => handleNumericChange(e.target.value)}
              placeholder="Enter a number"
              className="max-w-xs"
            />
          )}

          {question.type === "slider" && (
            <div className="max-w-md space-y-4">
              <Slider
                min={question.min ?? 0}
                max={question.max ?? 100}
                step={question.step ?? 1}
                value={[typeof value === "number" ? value : (typeof question.default === "number" ? question.default : 0)]}
                onValueChange={handleSliderChange}
              />
              <p className="text-lg font-semibold text-slate-900">
                {question.unit}
                {typeof value === "number" ? value : (typeof question.default === "number" ? question.default : 0)}
              </p>
            </div>
          )}

          {question.type === "paired" && question.fields && (
            <div className="space-y-4">
              {question.fields.map((field) => (
                <div key={field.key}>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    {field.label}
                  </label>
                  <Input
                    type="number"
                    min={field.min ?? 0}
                    max={field.max ?? 10000}
                    value={
                      (typeof value === "object" && value !== null
                        ? value[field.key]
                        : undefined) ?? ""
                    }
                    onChange={(e) =>
                      handlePairedChange(
                        field.key,
                        Number(e.target.value) || 0
                      )
                    }
                    className="max-w-xs"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="mt-10 flex justify-between">
          <Button variant="outline" onClick={onBack}>
            Back
          </Button>
          <Button onClick={onNext} disabled={!canProceed}>
            Next
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
