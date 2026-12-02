import { Carousel } from "@magpie-ui/react";

const views = [
  { id: "list", title: "List", detail: "Compare projects and sort by last update." },
  { id: "board", title: "Board", detail: "Group work by status and see what is in progress." },
  { id: "calendar", title: "Calendar", detail: "Find dates and upcoming milestones." },
];

export default function CarouselExample() {
  return (
    <Carousel
      aria-label="Project views"
      items={views.map(({ id, title, detail }) => ({
        id,
        content: (
          <div style={{ padding: "10px 12px" }}>
            <strong>{title}</strong>
            <p style={{ margin: "4px 0 0", color: "var(--muted-foreground)" }}>{detail}</p>
          </div>
        ),
      }))}
    />
  );
}
