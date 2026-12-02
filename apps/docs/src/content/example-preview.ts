import { lazy } from "react";
import type { ComponentType } from "react";
import { examplePath } from "./catalog-entry";

const previewModules = import.meta.glob<{ default: ComponentType }>("../examples/components/**/*.tsx");
const previews = new Map(
  Object.entries(previewModules).map(([path, load]) => [path, lazy(load)]),
);
const sources = import.meta.glob<string>("../examples/components/**/*.tsx", {
  eager: true,
  import: "default",
  query: "?raw",
});

export function getExamplePreview(id: string) {
  const path = `../${examplePath(id)}`;
  const preview = previews.get(path);
  const code = sources[path];
  if (!preview || !code) throw new Error(`Missing component example: ${path}`);
  return { preview, code: code.trimEnd() };
}
