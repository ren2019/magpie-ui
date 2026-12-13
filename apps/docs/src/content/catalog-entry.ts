import type { LucideIcon } from "lucide-react";

export type CatalogExample = {
  id: string;
  title: string;
  description: string;
};

type ApiReference = {
  columns: readonly string[];
  rows: readonly (readonly string[])[];
};

export type ComponentDoc = {
  slug: string;
  name: string;
  symbol?: string;
  description: string;
  icon: LucideIcon;
  examples: CatalogExample[];
  api: ApiReference;
  behavior?: string;
};

export function example(id: string, title: string, description: string): CatalogExample {
  return { id, title, description };
}

export function examplePath(id: string) {
  return `examples/components/${id}.tsx`;
}

export function componentImport({ name, symbol = name, slug }: ComponentDoc) {
  return `import { ${symbol} } from "@magpie-ui/react${slug.startsWith("blocks/") ? "/blocks" : ""}";`;
}

export function componentMarkdownPath(slug: string) {
  return slug.startsWith("blocks/") ? `${slug}.md` : `components/${slug}.md`;
}

export function props(rows: readonly [name: string, type: string, defaultValue: string, use: string][]): ApiReference {
  return { columns: ["Prop", "Type", "Default", "Use"], rows };
}
