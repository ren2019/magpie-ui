import { CodeBlock } from "@magpie-ui/react";

const code = [
  'const project = {',
  '  name: "Studio workspace",',
  '  visibility: "team",',
  '};',
].join("\n");

export default function CodeBlockExample() {
  return <CodeBlock code={code} language="TypeScript" filename="project.ts" />;
}
