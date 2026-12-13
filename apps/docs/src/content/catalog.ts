import { blockDocs } from "./blocks.ts";
import { foundationDocs } from "./components.ts";
import { contentDocs } from "./content.ts";
import { dataDocs } from "./data.ts";
import { formDocs } from "./forms.ts";
import { navigationDocs } from "./navigation.ts";

export const componentGroups = [
  { title: "Foundations", entries: foundationDocs },
  { title: "Forms", entries: formDocs },
  { title: "Navigation and overlays", entries: navigationDocs },
  { title: "Data and feedback", entries: dataDocs },
  { title: "Content and layout", entries: contentDocs },
];

export const components = componentGroups.flatMap(({ entries }) => entries);

export const catalogGroups = [...componentGroups, { title: "Blocks", entries: blockDocs }];
export const catalogEntries = [...components, ...blockDocs];
