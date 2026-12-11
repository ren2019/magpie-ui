import { useId, useLayoutEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Badge, Button, Card, CardContent, Checkbox, DatePicker,
  Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle, DialogTrigger,
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
  Field, FieldLabel, FieldLegend, FieldSet, Switch,
} from "@magpie-ui/react";
import type { CalendarDate } from "@magpie-ui/react";
import { applyTheme, defaultThemePreferences } from "@magpie-ui/react/theme";
import "@magpie-ui/react/styles.css";
import "./board.css";

const columns = ["To do", "In progress", "Done"] as const;
const labels = ["Design", "Engineering", "Research"] as const;
type Column = (typeof columns)[number];
type TaskLabel = (typeof labels)[number];
type BoardTheme = "light" | "dark";

interface BoardTask {
  id: number;
  title: string;
  column: Column;
  labels: TaskLabel[];
  due: CalendarDate | null;
  checklist: { text: string; done: boolean }[];
}

const initialTasks: BoardTask[] = [
  {
    id: 1, title: "Review onboarding copy", column: "To do", labels: ["Design"],
    due: "2026-12-15",
    checklist: [{ text: "Collect feedback", done: false }, { text: "Review empty states", done: false }],
  },
  {
    id: 2, title: "Interview two beta users", column: "To do", labels: ["Research"],
    due: null, checklist: [],
  },
  {
    id: 3, title: "Rework the invitation flow", column: "In progress", labels: ["Engineering"],
    due: "2026-12-18", checklist: [{ text: "Check error messages", done: true }],
  },
  {
    id: 4, title: "Draft the release checklist", column: "In progress", labels: [],
    due: null, checklist: [],
  },
  {
    id: 5, title: "Map the current onboarding", column: "Done", labels: ["Research"],
    due: null, checklist: [],
  },
];

function applyBoardTheme(mode: BoardTheme) {
  applyTheme(document.documentElement, { ...defaultThemePreferences, mode }, {
    colorScheme: mode,
    prefersReducedMotion: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  });
}

function CardEditor({ task, save }: { task: BoardTask; save: (task: BoardTask) => void }) {
  const [draft, setDraft] = useState(task);
  const fieldId = useId();

  return (
    <form className="editor" onSubmit={(event) => {
      event.preventDefault();
      save(draft);
    }}>
      <FieldSet>
        <FieldLegend>Labels</FieldLegend>
        <div className="choices">
          {labels.map((label) => (
            <Field key={label} orientation="horizontal">
              <Checkbox
                id={`${fieldId}-${label}`}
                checked={draft.labels.includes(label)}
                onCheckedChange={(checked) => setDraft((current) => ({
                  ...current,
                  labels: checked === true
                    ? [...current.labels, label]
                    : current.labels.filter((item) => item !== label),
                }))}
              />
              <FieldLabel htmlFor={`${fieldId}-${label}`}>{label}</FieldLabel>
            </Field>
          ))}
        </div>
      </FieldSet>
      <Field>
        <FieldLabel htmlFor={`${fieldId}-due`}>Due date</FieldLabel>
        <DatePicker
          id={`${fieldId}-due`}
          calendarLabel="Choose due date"
          value={draft.due}
          onValueChange={(due) => setDraft((current) => ({ ...current, due }))}
        />
      </Field>
      {draft.checklist.length > 0 && (
        <FieldSet>
          <FieldLegend>Checklist</FieldLegend>
          <div className="choices">
            {draft.checklist.map((item, index) => (
              <Field key={item.text} orientation="horizontal">
                <Checkbox
                  id={`${fieldId}-item-${index}`}
                  checked={item.done}
                  onCheckedChange={(checked) => setDraft((current) => ({
                    ...current,
                    checklist: current.checklist.map((entry, position) =>
                      position === index ? { ...entry, done: checked === true } : entry),
                  }))}
                />
                <FieldLabel htmlFor={`${fieldId}-item-${index}`}>{item.text}</FieldLabel>
              </Field>
            ))}
          </div>
        </FieldSet>
      )}
      <footer className="editor-actions">
        <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
        <Button type="submit">Save changes</Button>
      </footer>
    </form>
  );
}

function moveButtonId(taskId: number) {
  return `move-task-${taskId}`;
}

function TaskCard({ task, onSave }: { task: BoardTask; onSave: (task: BoardTask) => void }) {
  const [editing, setEditing] = useState(false);
  const completed = task.checklist.filter((item) => item.done).length;

  return (
    <Card className="task-card" role="article" aria-label={task.title}>
      <CardContent className="task-content">
        <div className="task-heading">
          <Dialog open={editing} onOpenChange={setEditing}>
            <DialogTrigger asChild>
              <Button variant="ghost" className="task-title">{task.title}</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogTitle>{task.title}</DialogTitle>
              <DialogDescription>Edit the card’s labels, due date and checklist.</DialogDescription>
              {editing && <CardEditor task={task} save={(draft) => {
                onSave(draft);
                setEditing(false);
              }} />}
            </DialogContent>
          </Dialog>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button id={moveButtonId(task.id)} size="icon" variant="ghost" aria-label={`Move ${task.title}`}>
                <span aria-hidden="true">⋯</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {columns.filter((column) => column !== task.column).map((column) => (
                <DropdownMenuItem key={column} onSelect={() => onSave({ ...task, column })}>
                  Move to {column}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        {task.labels.length > 0 && (
          <div className="task-labels">
            {task.labels.map((label) => <Badge key={label} variant="secondary">{label}</Badge>)}
          </div>
        )}
        {(task.due || task.checklist.length > 0) && (
          <div className="task-details">
            {task.due && <span>Due <time dateTime={task.due}>{task.due}</time></span>}
            {task.checklist.length > 0 && <span>Checklist {completed}/{task.checklist.length}</span>}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function App() {
  const [tasks, setTasks] = useState(initialTasks);
  const [mode, setMode] = useState<BoardTheme>("light");
  const [announcement, setAnnouncement] = useState("");
  const movedTask = useRef<number | null>(null);

  useLayoutEffect(() => {
    if (movedTask.current === null) return;
    document.getElementById(moveButtonId(movedTask.current))?.focus();
    movedTask.current = null;
  }, [tasks]);

  function saveTask(next: BoardTask) {
    const previous = tasks.find((task) => task.id === next.id);
    const moved = previous?.column !== next.column;
    if (moved) movedTask.current = next.id;
    setTasks((current) => current.map((task) => task.id === next.id ? next : task));
    setAnnouncement(moved ? `Moved ${next.title} to ${next.column}.` : `Saved ${next.title}.`);
  }

  return (
    <main className="workspace">
      <header className="page-header">
        <h1>Studio board</h1>
        <label className="theme-toggle">
          Dark mode
          <Switch checked={mode === "dark"} onCheckedChange={(dark) => {
            const next = dark ? "dark" : "light";
            applyBoardTheme(next);
            setMode(next);
          }} />
        </label>
      </header>
      <div className="board">
        {columns.map((column, index) => {
          const columnTasks = tasks.filter((task) => task.column === column);
          const heading = `column-${index}`;
          return (
            <section className="board-column" key={column} aria-labelledby={heading}>
              <header className="column-header">
                <h2 id={heading}>{column}</h2>
                <Badge variant="outline">{columnTasks.length}</Badge>
              </header>
              {columnTasks.map((task) => <TaskCard key={task.id} task={task} onSave={saveTask} />)}
              {columnTasks.length === 0 && <p className="empty-column">No cards</p>}
            </section>
          );
        })}
      </div>
      <p className="board-status" role="status">{announcement}</p>
    </main>
  );
}

const root = document.getElementById("root");
if (!root) throw new Error("Missing app root");
applyBoardTheme("light");
createRoot(root).render(<App />);
