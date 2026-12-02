import { useRef, useState } from "react";
import type { FormEvent, ReactNode } from "react";
import { Check, Ellipsis, Monitor, Moon, Plus, RotateCcw, Sun } from "lucide-react";
import {
  Button, Card, Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle, DialogTrigger,
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger,
  Input, Label, Select, SelectContent, SelectItem, SelectTrigger, SelectValue, Switch, Typography,
} from "@magpie-ui/react";
import { accentPresets, defaultThemePreferences } from "@magpie-ui/react/theme";
import type { AccentPreset, ThemeMode, ThemePreferences } from "@magpie-ui/react/theme";

export const modeOptions = [
  { value: "system", label: "System", icon: Monitor },
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
] satisfies { value: ThemeMode; label: string; icon: typeof Sun }[];

const presets = Object.keys(accentPresets).filter(isAccentPreset);
const acceptedImageTypes = ["image/png", "image/jpeg", "image/gif", "image/webp"];

type AppearanceProps = {
  preferences: ThemePreferences;
  onChange: (preferences: Partial<ThemePreferences>) => void;
};

export function Appearance({ preferences, onChange }: AppearanceProps) {
  const [resetOpen, setResetOpen] = useState(false);
  const [feedback, setFeedback] = useState("");
  const optionsButton = useRef<HTMLButtonElement>(null);
  const resetFromMenu = useRef(false);

  async function copyPreferences() {
    try {
      await navigator.clipboard.writeText(JSON.stringify(preferences, null, 2));
      setFeedback("Theme settings copied.");
    } catch {
      setFeedback("Clipboard access is unavailable.");
    }
  }

  return (
    <>
      <div className="page-intro appearance-intro">
        <div>
          <Typography variant="h1">Appearance</Typography>
          <p>Customize the catalog and its component previews.</p>
        </div>
        <Dialog open={resetOpen} onOpenChange={setResetOpen}>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button ref={optionsButton} variant="secondary" size="sm"><Ellipsis size={15} /> More options</Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" aria-label="Appearance options" onCloseAutoFocus={(event) => {
              if (resetFromMenu.current) {
                event.preventDefault();
                resetFromMenu.current = false;
              }
            }}>
              <DropdownMenuItem onSelect={copyPreferences}>Copy theme settings</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onSelect={() => {
                resetFromMenu.current = true;
                setResetOpen(true);
              }}>
                <RotateCcw size={14} /> Reset appearance…
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <DialogContent onCloseAutoFocus={(event) => {
            event.preventDefault();
            optionsButton.current?.focus();
          }}>
            <DialogTitle>Reset appearance?</DialogTitle>
            <DialogDescription>Restore the catalog’s default theme, accent color, and display settings.</DialogDescription>
            <div className="dialog-actions">
              <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
              <Button onClick={() => {
                onChange(defaultThemePreferences);
                setResetOpen(false);
                setFeedback("Appearance reset.");
              }}>Reset appearance</Button>
            </div>
          </DialogContent>
        </Dialog>
        <p className="catalog-toast" role="status">{feedback}</p>
      </div>

      <Card className="appearance-card">
        <Setting label="Color mode" description="Match the system or choose light or dark.">
          <div className="segmented appearance-modes" role="group" aria-label="Color mode">
            {modeOptions.map(({ value, label, icon: Icon }) => (
              <Button
                key={value}
                variant="ghost"
                size="sm"
                aria-pressed={preferences.mode === value}
                onClick={() => onChange({ mode: value })}
              >
                <Icon size={13} aria-hidden="true" />{label}
              </Button>
            ))}
          </div>
        </Setting>

        <Setting label="Accent color" description="Used for primary actions, selections, and focus.">
          <div className="accent-options" role="group" aria-label="Accent color">
            {presets.map((name) => {
              const { label, color } = accentPresets[name];
              const selected = preferences.accent.kind === "preset" && preferences.accent.name === name;
              return (
                <Button
                  key={name}
                  variant="ghost"
                  size="icon"
                  className="accent-button"
                  aria-label={label}
                  aria-pressed={selected}
                  title={label}
                  onClick={() => onChange({ accent: { kind: "preset", name } })}
                >
                  <span style={{ backgroundColor: color }} aria-hidden="true" />
                </Button>
              );
            })}
            <CustomAccent
              preferences={preferences}
              onChange={(color) => onChange({ accent: { kind: "custom", color } })}
            />
          </div>
        </Setting>

        <BackgroundSetting background={preferences.background} onChange={(background) => onChange({ background })} />

        <Setting id="catalog-font" label="Interface font" description="Used across the catalog and its examples.">
          <Select
            value={preferences.font}
            onValueChange={(font) => {
              if (font === "system" || font === "serif" || font === "mono") onChange({ font });
            }}
          >
            <SelectTrigger id="catalog-font"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="system">System</SelectItem>
              <SelectItem value="serif">Serif</SelectItem>
              <SelectItem value="mono">Monospace</SelectItem>
            </SelectContent>
          </Select>
        </Setting>

        <Setting id="catalog-motion" label="Reduce motion" description="Also follows your system preference.">
          <Switch id="catalog-motion" checked={preferences.reduceMotion} onCheckedChange={(reduceMotion) => onChange({ reduceMotion })} />
        </Setting>
      </Card>
    </>
  );
}

function isAccentPreset(value: string): value is AccentPreset {
  return Object.hasOwn(accentPresets, value);
}

function Setting({ id, label, description, children }: {
  id?: string;
  label: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <div className="display-option">
      <div className="display-text">
        {id ? <Label htmlFor={id}>{label}</Label> : <span>{label}</span>}
        <p>{description}</p>
      </div>
      {children}
    </div>
  );
}

function BackgroundSetting({ background, onChange }: {
  background: string | null;
  onChange: (image: string | null) => void;
}) {
  const fileInput = useRef<HTMLInputElement>(null);
  const [error, setError] = useState("");

  function chooseImage(file: File | undefined) {
    if (!file) return;
    setError("");
    if (!acceptedImageTypes.includes(file.type) || file.size > 2 * 1024 * 1024) {
      setError("Choose a PNG, JPEG, GIF, or WebP image up to 2 MB.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") onChange(reader.result);
    };
    reader.onerror = () => setError("The image could not be opened.");
    reader.readAsDataURL(file);
  }

  return (
    <Setting label="Background image" description={error || "Choose an image for the catalog background."}>
      <div className="background-controls">
        {error && <span className="sr-only" role="alert">{error}</span>}
        {background && <img className="background-thumbnail" src={background} alt="" />}
        <input
          hidden
          ref={fileInput}
          type="file"
          accept={acceptedImageTypes.join(",")}
          aria-label="Background image"
          onChange={(event) => {
            chooseImage(event.currentTarget.files?.[0]);
            event.currentTarget.value = "";
          }}
        />
        <Button size="sm" variant="secondary" onClick={() => fileInput.current?.click()}>{background ? "Change…" : "Choose…"}</Button>
        {background && <Button size="sm" variant="ghost" onClick={() => { setError(""); onChange(null); }}>Remove</Button>}
      </div>
    </Setting>
  );
}

function CustomAccent({ preferences, onChange }: {
  preferences: ThemePreferences;
  onChange: (color: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const current = preferences.accent.kind === "custom" ? preferences.accent.color : null;
  const [draft, setDraft] = useState("");
  const [error, setError] = useState(false);
  const valid = /^#[\da-f]{6}$/i.test(draft);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!valid) {
      setError(true);
      return;
    }
    onChange(draft.toLowerCase());
    setOpen(false);
  }

  return (
    <Dialog open={open} onOpenChange={(next) => {
      if (next) {
        setDraft(current ?? accentPresets.default.color);
        setError(false);
      }
      setOpen(next);
    }}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon" className="accent-button accent-custom" aria-label="Custom accent" aria-pressed={current !== null} title="Custom accent">
          <span style={current ? { backgroundColor: current } : undefined}>{current ? <Check size={12} /> : <Plus size={14} />}</span>
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogTitle>Custom accent</DialogTitle>
        <DialogDescription>Choose a color or enter a six-digit hex value.</DialogDescription>
        <form onSubmit={submit} className="dialog-form" noValidate>
          <Label htmlFor="accent-hex">Hex color</Label>
          <div className="accent-inputs">
            <Input
              type="color"
              aria-label="Pick a color"
              value={valid ? draft : accentPresets.default.color}
              onChange={(event) => { setDraft(event.currentTarget.value); setError(false); }}
            />
            <Input
              id="accent-hex"
              value={draft}
              aria-invalid={error}
              aria-describedby={error ? "accent-error" : undefined}
              spellCheck={false}
              onChange={(event) => { setDraft(event.currentTarget.value); setError(false); }}
            />
          </div>
          {error && <p id="accent-error" role="alert">Enter a color such as #4f46e5.</p>}
          <div className="dialog-actions">
            <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
            <Button type="submit">Apply color</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
