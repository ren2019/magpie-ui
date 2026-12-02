import {
  Button, Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle, DialogTrigger,
} from "@magpie-ui/react";

export default function DialogDetailsExample() {
  return (
    <Dialog>
      <DialogTrigger asChild><Button variant="outline">View project details</Button></DialogTrigger>
      <DialogContent closeLabel="Close project details">
        <DialogTitle>Project details</DialogTitle>
        <DialogDescription>Studio workspace includes three projects and two members.</DialogDescription>
        <DialogClose asChild>
          <Button size="sm" style={{ marginTop: 14 }}>Done</Button>
        </DialogClose>
      </DialogContent>
    </Dialog>
  );
}
