import { useState } from "react";
import { Button, Questionnaire } from "@magpie-ui/react";
import type { QuestionnaireAnswers, QuestionnaireQuestion } from "@magpie-ui/react";

const questions: QuestionnaireQuestion[] = [
  {
    id: "visibility",
    kind: "single",
    label: "Who should see the project?",
    required: true,
    options: [
      { value: "private", label: "Only me" },
      { value: "team", label: "My team" },
    ],
  },
  { id: "note", kind: "text", label: "Any setup notes?", placeholder: "Add a note for the team" },
];

export default function QuestionnaireExample() {
  const [answers, setAnswers] = useState<QuestionnaireAnswers>();

  return answers ? (
    <div style={{ display: "grid", gap: 6, justifyItems: "start" }}>
      <span role="status">Saved for {answers.visibility === "team" ? "my team" : "only me"}.</span>
      {typeof answers.note === "string" && <span>{answers.note}</span>}
      <Button size="sm" variant="outline" onClick={() => setAnswers(undefined)}>Start again</Button>
    </div>
  ) : <Questionnaire questions={questions} onSubmit={setAnswers} />;
}
