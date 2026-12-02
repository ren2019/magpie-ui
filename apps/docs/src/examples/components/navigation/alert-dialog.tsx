import { useState } from "react";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogTitle,
  AlertDialogTrigger, Button, Typography,
} from "@magpie-ui/react";

export default function AlertDialogExample() {
  const [archived, setArchived] = useState(false);

  return (
    <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 8 }}>
      <AlertDialog>
        <AlertDialogTrigger asChild><Button variant="outline">Archive project</Button></AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogTitle>Archive this project?</AlertDialogTitle>
          <AlertDialogDescription>The project will be removed from the active list.</AlertDialogDescription>
          <div style={{ display: "flex", gap: 8, justifyContent: "end" }}>
            <AlertDialogCancel asChild><Button variant="outline">Cancel</Button></AlertDialogCancel>
            <AlertDialogAction asChild><Button variant="destructive" onClick={() => setArchived(true)}>Archive</Button></AlertDialogAction>
          </div>
        </AlertDialogContent>
      </AlertDialog>
      <Typography variant="muted" role="status">{archived ? "Project archived" : "Project active"}</Typography>
    </div>
  );
}
