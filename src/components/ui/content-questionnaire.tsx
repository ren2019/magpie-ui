import { useId, useLayoutEffect, useRef, useState } from "react";
import type { ComponentProps, FormEvent } from "react";
import { Button } from "./basics.js";
import { classNames } from "./class-name.js";

export type QuestionnaireAnswer = string | readonly string[];
export type QuestionnaireAnswers = Partial<Record<string, QuestionnaireAnswer>>;

export type QuestionnaireOption = {
  value: string;
  label: string;
};

type QuestionBase = {
  id: string;
  label: string;
  description?: string;
  required?: boolean;
  validate?: (answer: QuestionnaireAnswer | undefined) => string | undefined;
};

export type QuestionnaireQuestion = QuestionBase & (
  | { kind: "single" | "multiple"; options: readonly QuestionnaireOption[] }
  | { kind: "text"; placeholder?: string }
);

export type QuestionnaireProps = Omit<ComponentProps<"form">, "children" | "onSubmit" | "defaultValue"> & {
  questions: readonly QuestionnaireQuestion[];
  value?: QuestionnaireAnswers;
  defaultValue?: QuestionnaireAnswers;
  onValueChange?: (answers: QuestionnaireAnswers) => void;
  onSubmit: (answers: QuestionnaireAnswers) => void;
};

function getValidationError(question: QuestionnaireQuestion, answer: QuestionnaireAnswer | undefined) {
  const empty = typeof answer === "string" ? answer.trim() === "" : !answer?.length;
  if (empty) return question.required ? "Answer this question to continue." : undefined;

  if (question.kind === "text") {
    if (typeof answer !== "string") return "Enter a text answer.";
  } else {
    const options = question.options.map(({ value }) => value);
    const valid = question.kind === "single"
      ? typeof answer === "string" && options.includes(answer)
      : typeof answer !== "string" && answer?.every((value) => options.includes(value));
    if (!valid) return "Choose from the available options.";
  }

  return question.validate?.(answer);
}

export function Questionnaire({
  className,
  questions,
  value,
  defaultValue = {},
  onValueChange,
  onSubmit,
  ...props
}: QuestionnaireProps) {
  const id = useId();
  const [storedAnswers, setStoredAnswers] = useState(defaultValue);
  const [step, setStep] = useState(0);
  const [error, setError] = useState<string>();
  const legendRef = useRef<HTMLLegendElement>(null);
  const focusQuestionRef = useRef(false);
  const answers = value ?? storedAnswers;
  const lastStep = questions.length - 1;
  const position = Math.max(0, Math.min(step, lastStep));
  const question = questions[position];
  const questionId = question?.id;
  const answer = questionId === undefined ? undefined : answers[questionId];

  useLayoutEffect(() => {
    if (!focusQuestionRef.current) return;
    focusQuestionRef.current = false;
    legendRef.current?.focus();
  }, [questionId]);

  if (!question) return null;

  const current = question;
  const descriptionId = current.description ? `${id}-description` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [descriptionId, errorId].filter(Boolean).join(" ") || undefined;

  function update(next: QuestionnaireAnswers) {
    if (value === undefined) setStoredAnswers(next);
    onValueChange?.(next);
    setError(undefined);
  }

  function goTo(index: number) {
    if (index === position) return;
    focusQuestionRef.current = true;
    setStep(index);
    setError(undefined);
  }

  function advance(next: QuestionnaireAnswers, skipCurrent = false) {
    const problem = skipCurrent ? undefined : getValidationError(current, next[current.id]);
    if (problem) {
      setError(problem);
      return;
    }

    if (position < lastStep) {
      goTo(position + 1);
      return;
    }

    for (const [index, item] of questions.entries()) {
      if (index === position) continue;
      const problem = getValidationError(item, next[item.id]);
      if (!problem) continue;
      goTo(index);
      setError(problem);
      return;
    }

    onSubmit(next);
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    advance(answers);
  }

  return (
    <form className={classNames("mp-questionnaire", className)} {...props} onSubmit={submit}>
      <p className="mp-questionnaire__progress" aria-live="polite">Question {position + 1} of {questions.length}</p>
      <fieldset aria-describedby={describedBy} className="mp-questionnaire__fields">
        <legend ref={legendRef} tabIndex={-1}>{current.label}{current.required && <span> (required)</span>}</legend>
        {current.description && <p id={descriptionId}>{current.description}</p>}
        {current.kind === "text" ? (
          <textarea
            aria-label={current.label}
            aria-required={current.required}
            aria-invalid={!!error}
            aria-describedby={describedBy}
            placeholder={current.placeholder}
            name={current.id}
            value={typeof answer === "string" ? answer : ""}
            onChange={(event) => update({ ...answers, [current.id]: event.currentTarget.value })}
          />
        ) : current.options.map((option) => {
          const selected = current.kind === "multiple" && answer && typeof answer !== "string" ? answer : [];
          const checked = current.kind === "single" ? answer === option.value : selected.includes(option.value);
          return (
            <label key={option.value}>
              <input
                type={current.kind === "single" ? "radio" : "checkbox"}
                checked={checked}
                name={`${id}-${current.id}`}
                value={option.value}
                onChange={(event) => {
                  const next = current.kind === "single" ? option.value : event.currentTarget.checked
                    ? [...selected, option.value]
                    : selected.filter((item) => item !== option.value);
                  update({ ...answers, [current.id]: next });
                }}
              />
              {option.label}
            </label>
          );
        })}
        {error && <p className="mp-questionnaire__error" id={errorId} role="alert">{error}</p>}
      </fieldset>
      <div className="mp-questionnaire__actions">
        <Button variant="outline" size="sm" disabled={position === 0} onClick={() => goTo(position - 1)}>Back</Button>
        {!current.required && (
          <Button variant="ghost" size="sm" onClick={() => {
            const next = { ...answers };
            delete next[current.id];
            update(next);
            advance(next, true);
          }}>Skip</Button>
        )}
        <Button type="submit" size="sm">{position === lastStep ? "Submit" : "Next"}</Button>
      </div>
    </form>
  );
}
