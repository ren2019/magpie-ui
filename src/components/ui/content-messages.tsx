import { useLayoutEffect, useRef, useState } from "react";
import type { ComponentProps, ReactNode } from "react";
import { Button } from "./basics.js";
import { classNames } from "./class-name.js";

export type CodeBlockProps = Omit<ComponentProps<"figure">, "children"> & {
  code: string;
  language?: string;
  filename?: string;
  wrap?: boolean;
  onCopy?: (code: string) => void | Promise<void>;
};

export function CodeBlock({ className, code, language, filename, wrap = false, onCopy, ...props }: CodeBlockProps) {
  const [copyResult, setCopyResult] = useState<{ code: string; message: string }>();

  async function copy() {
    try {
      if (onCopy) await onCopy(code);
      else await navigator.clipboard.writeText(code);
      setCopyResult({ code, message: "Copied" });
    } catch {
      setCopyResult({ code, message: "Could not copy" });
    }
  }

  return (
    <figure className={classNames("mp-code-block", className)} data-wrap={wrap || undefined} {...props}>
      <figcaption className="mp-code-block__header">
        <span>{filename ?? language ?? "Code"}</span>
        <span className="mp-code-block__actions">
          <span role="status">{copyResult?.code === code ? copyResult.message : ""}</span>
          <Button variant="outline" size="sm" onClick={copy}>Copy code</Button>
        </span>
      </figcaption>
      <pre tabIndex={0} aria-label={language ? `${language} code` : "Code"}><code>{code}</code></pre>
    </figure>
  );
}

export type MessageProps = ComponentProps<"article"> & {
  align?: "start" | "end";
};

export function Message({ align = "start", className, ...props }: MessageProps) {
  return <article className={classNames("mp-message", className)} data-align={align} {...props} />;
}

export function MessageGroup({ className, ...props }: ComponentProps<"div">) {
  return <div className={classNames("mp-message-group", className)} {...props} />;
}

export function MessageAvatar({ className, ...props }: ComponentProps<"div">) {
  return <div className={classNames("mp-message__avatar", className)} {...props} />;
}

export function MessageContent({ className, ...props }: ComponentProps<"div">) {
  return <div className={classNames("mp-message__content", className)} {...props} />;
}

export function MessageHeader({ className, ...props }: ComponentProps<"header">) {
  return <header className={classNames("mp-message__header", className)} {...props} />;
}

export function MessageFooter({ className, ...props }: ComponentProps<"footer">) {
  return <footer className={classNames("mp-message__footer", className)} {...props} />;
}

export type BubbleProps = ComponentProps<"div"> & {
  variant?: "default" | "outline" | "muted";
};

export function Bubble({ className, variant = "default", ...props }: BubbleProps) {
  return <div data-variant={variant} className={classNames("mp-bubble", className)} {...props} />;
}

export function BubbleContent({ className, ...props }: ComponentProps<"div">) {
  return <div className={classNames("mp-bubble__content", className)} {...props} />;
}

export function BubbleActions({ className, ...props }: ComponentProps<"div">) {
  return <div className={classNames("mp-bubble__actions", className)} {...props} />;
}

export type MarkerProps = ComponentProps<"div"> & {
  variant?: "status" | "note" | "separator";
};

export function Marker({ className, variant = "status", role, ...props }: MarkerProps) {
  return <div className={classNames("mp-marker", className)} data-variant={variant} role={role ?? (variant === "status" ? "status" : undefined)} {...props} />;
}

export type TraceStatus = "queued" | "running" | "complete" | "error";

export type TraceStep = {
  id: string;
  label: string;
  status: TraceStatus;
  details?: ReactNode;
};

const traceLabels: Record<TraceStatus, string> = {
  queued: "Queued",
  running: "Running",
  complete: "Complete",
  error: "Error",
};

export type TraceProps = Omit<ComponentProps<"ol">, "children"> & {
  steps: readonly TraceStep[];
};

export function Trace({ className, steps, ...props }: TraceProps) {
  return (
    <ol className={classNames("mp-trace", className)} {...props}>
      {steps.map(({ id, label, status, details }) => (
        <li key={id} data-status={status}>
          <span className="mp-trace__dot" aria-hidden="true" />
          <div>
            <div className="mp-trace__step"><strong>{label}</strong><span>{traceLabels[status]}</span></div>
            {details !== undefined && (
              <details className="mp-trace__details">
                <summary aria-label={`Details for ${label}`}>Details</summary>
                <div>{details}</div>
              </details>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}

export type AttachmentState =
  | { kind: "ready" }
  | { kind: "uploading"; progress?: number }
  | { kind: "error"; message: string };

export type AttachmentProps = Omit<ComponentProps<"article">, "children"> & {
  name: string;
  description?: ReactNode;
  href?: string;
  media?: ReactNode;
  actions?: ReactNode;
  state?: AttachmentState;
};

export function Attachment({
  className,
  name,
  description,
  href,
  media,
  actions,
  state,
  ...props
}: AttachmentProps) {
  return (
    <article className={classNames("mp-attachment", className)} {...props}>
      {media && <div className="mp-attachment__media">{media}</div>}
      <div className="mp-attachment__body">
        {href ? <a href={href}>{name}</a> : <strong>{name}</strong>}
        {description && <div className="mp-attachment__description">{description}</div>}
        {state?.kind === "uploading" && <progress value={state.progress} max={100} aria-label={`Uploading ${name}`} />}
        {state?.kind === "error" && <div className="mp-attachment__error" role="status">{state.message}</div>}
      </div>
      {actions && <div className="mp-attachment__actions">{actions}</div>}
    </article>
  );
}

export type MessageScrollerProps = Omit<ComponentProps<"section">, "onScroll"> & {
  follow?: boolean;
  initialPosition?: "start" | "end";
  latestLabel?: string;
  viewportHeight?: number | string;
};

function isAtLatest(viewport: HTMLElement) {
  return viewport.scrollHeight - viewport.scrollTop - viewport.clientHeight <= 4;
}

export function MessageScroller({
  children,
  className,
  follow = true,
  initialPosition = "end",
  latestLabel = "Jump to latest",
  viewportHeight = 200,
  "aria-label": label = "Conversation",
  ...props
}: MessageScrollerProps) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const atLatestRef = useRef(initialPosition === "end");
  const [atLatest, setAtLatest] = useState(atLatestRef.current);

  function recordPosition(viewport: HTMLDivElement) {
    atLatestRef.current = isAtLatest(viewport);
    setAtLatest(atLatestRef.current);
  }

  useLayoutEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    viewport.scrollTop = initialPosition === "end" ? viewport.scrollHeight : 0;
    recordPosition(viewport);
  }, [initialPosition]);

  useLayoutEffect(() => {
    const viewport = viewportRef.current;
    const content = contentRef.current;
    if (!viewport || !content) return;
    const observer = new ResizeObserver(() => {
      if (follow && atLatestRef.current) viewport.scrollTop = viewport.scrollHeight;
      recordPosition(viewport);
    });
    observer.observe(viewport);
    observer.observe(content);
    return () => observer.disconnect();
  }, [follow]);

  return (
    <section className={classNames("mp-message-scroller", className)} aria-label={label} {...props}>
      <div
        className="mp-message-scroller__viewport"
        style={{ blockSize: viewportHeight }}
        aria-label={label}
        tabIndex={0}
        role="log"
        ref={viewportRef}
        onScroll={(event) => recordPosition(event.currentTarget)}
      >
        <div ref={contentRef} className="mp-message-scroller__content">{children}</div>
      </div>
      <div className="mp-message-scroller__actions">
        <Button
          variant="outline"
          size="sm"
          aria-disabled={atLatest}
          onClick={() => {
            const viewport = viewportRef.current;
            if (!viewport || atLatest) return;
            viewport.scrollTop = viewport.scrollHeight;
            recordPosition(viewport);
          }}
        >
          {latestLabel}
        </Button>
      </div>
    </section>
  );
}
