import { useId, useState } from "react";
import type { ReactNode } from "react";
import { Button, Field, FieldError, Input, Label, Textarea } from "../index.js";

export interface FormField {
  name: string;
  label: string;
  required?: boolean;
  type?: "text" | "email" | "url" | "number";
  advanced?: boolean;
  validate?: (value: string) => string | undefined;
}

export interface FormBlockProps {
  title: string;
  fields: readonly FormField[];
  values: Readonly<Record<string, string>>;
  onSave: (next: Record<string, string>) => void;
}

export function FormBlock({ title, fields, values, onSave }: FormBlockProps) {
  const prefix = useId();
  const [draft, setDraft] = useState<Record<string, string>>({});
  const [text, setText] = useState("");
  const [preview, setPreview] = useState<Record<string, string>>();
  const [error, setError] = useState("");
  const dirty = fields.some(({ name }) => draft[name] !== undefined && draft[name] !== values[name]);
  const value = (name: string) => draft[name] ?? values[name] ?? "";
  const invalid = fields.map(field => field.validate?.(value(field.name)));
  function inspect() {
    try {
      const data: unknown = JSON.parse(text);
      if (!data || typeof data !== "object" || Array.isArray(data)) throw new Error();
      const entries = Object.entries(data);
      if (!entries.length || entries.some(([key, item]) =>
        !fields.some(field => field.name === key) || typeof item !== "string")) throw new Error();
      setPreview(Object.fromEntries(entries));
    } catch {
      setError("Use a JSON object with known field names and text values.");
    }
  }
  function group(advanced: boolean) {
    return fields.map((field, index) => {
      if (Boolean(field.advanced) !== advanced) return null;
      const id = prefix + index;
      return <Field key={field.name} invalid={!!invalid[index]}>
        <Label htmlFor={id}>{field.label}</Label>
        <Input id={id} name={field.name} type={field.type} required={field.required}
          value={value(field.name)} aria-invalid={!!invalid[index]}
          aria-describedby={invalid[index] ? id + "-error" : undefined}
          onChange={event => setDraft({ ...draft, [field.name]: event.target.value })} />
        {invalid[index] && <FieldError id={id + "-error"}>{invalid[index]}</FieldError>}
      </Field>;
    });
  }
  return <form className="mp-block" onSubmit={event => {
    event.preventDefault();
    if (!dirty || invalid.some(Boolean)) return;
    onSave({ ...values, ...draft });
    setDraft({});
  }}>
    <div className="mp-block-row"><strong>{title}</strong>
      <small role="status">{dirty ? "Unsaved changes" : "No pending changes"}</small></div>
    {group(false)}
    {fields.some(field => field.advanced) && <details open={fields.some((f, i) => f.advanced && invalid[i]) || undefined}>
      <summary>Advanced options</summary>{group(true)}
    </details>}
    <details>
      <summary>Import settings</summary>
      <Textarea aria-label="JSON settings" value={text} onChange={event => {
        setText(event.target.value); setPreview(undefined); setError("");
      }} />
      <Button variant="outline" size="sm" onClick={inspect}>Preview import</Button>
      {error && <p role="alert">{error}</p>}
      {preview && <>
        <pre>{JSON.stringify(preview, null, 2)}</pre>
        <Button size="sm" onClick={() => {
          setDraft({ ...draft, ...preview }); setPreview(undefined); setText("");
        }}>Apply to draft</Button>
      </>}
    </details>
    <div className="mp-block-row">
      <Button variant="outline" disabled={!dirty} onClick={() => setDraft({})}>Discard changes</Button>
      <Button type="submit" disabled={!dirty || invalid.some(Boolean)}>Save changes</Button>
    </div>
  </form>;
}

export type AuthMode = "login" | "signup";
export interface AuthBlockProps {
  title: string;
  mode: AuthMode;
  onModeChange: (mode: AuthMode) => void;
  onSubmit: (mode: AuthMode, email: string, password: string) => void;
  message?: ReactNode;
  pending?: boolean;
}

export function AuthBlock({ title, mode, onModeChange, onSubmit, message, pending }: AuthBlockProps) {
  const id = useId();
  const login = mode === "login";
  return <form className="mp-block mp-block-auth" key={mode} onSubmit={event => {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    onSubmit(mode, String(fields.get("email")), String(fields.get("password")));
  }}>
    <h3>{title}</h3>
    <Field><Label htmlFor={id}>Email</Label>
      <Input id={id} name="email" autoComplete="username" required type="email" /></Field>
    <Field><Label htmlFor={id + "-pass"}>Password</Label>
      <Input id={id + "-pass"} type="password" name="password" required
        autoComplete={login ? "current-password" : "new-password"} /></Field>
    <Button type="submit" disabled={pending}>{login ? "Sign in" : "Create account"}</Button>
    <Button variant="ghost" disabled={pending} onClick={() => onModeChange(login ? "signup" : "login")}>
      {login ? "Sign up" : "Back to sign in"}
    </Button>
    {message && <div role="status">{message}</div>}
  </form>;
}
