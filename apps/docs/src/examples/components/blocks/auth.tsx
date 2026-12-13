import { useState } from "react";
import { AuthBlock } from "@magpie-ui/react/blocks";
import type { AuthMode } from "@magpie-ui/react/blocks";

export default function AuthExample() {
  const [mode, setMode] = useState<AuthMode>("login");
  const [message, setMessage] = useState("");
  return <AuthBlock title="Studio workspace" mode={mode} message={message}
    onModeChange={next => { setMode(next); setMessage(""); }}
    onSubmit={action => setMessage(action === "login" ? "Signed in locally." : "Demo account created.")} />;
}
