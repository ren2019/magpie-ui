import { Accordion, AccordionContent, AccordionHeader, AccordionItem, AccordionTrigger } from "@magpie-ui/react";

export default function AccordionExample() {
  return (
    <Accordion type="single" collapsible defaultValue="retention" style={{ maxWidth: "22rem" }}>
      <AccordionItem value="retention">
        <AccordionHeader><AccordionTrigger>How long are logs kept?</AccordionTrigger></AccordionHeader>
        <AccordionContent>Logs are available for 30 days.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="export">
        <AccordionHeader><AccordionTrigger>Who can export logs?</AccordionTrigger></AccordionHeader>
        <AccordionContent>Workspace owners can export logs.</AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
