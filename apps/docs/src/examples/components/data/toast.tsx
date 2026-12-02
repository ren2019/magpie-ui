import { useState } from "react";
import {
  Button, Toast, ToastClose, ToastDescription, ToastProvider, ToastTitle, ToastViewport,
} from "@magpie-ui/react";

export default function ToastExample() {
  const [open, setOpen] = useState(false);

  return (
    <ToastProvider duration={5000}>
      <Button size="sm" onClick={() => setOpen(true)}>Notify when saved</Button>
      <Toast open={open} onOpenChange={setOpen}>
        <ToastTitle>Settings saved</ToastTitle>
        <ToastDescription>Your workspace will use these preferences.</ToastDescription>
        <ToastClose aria-label="Dismiss notification">×</ToastClose>
      </Toast>
      <ToastViewport />
    </ToastProvider>
  );
}
