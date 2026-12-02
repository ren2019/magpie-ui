import { useState } from "react";
import { Bubble, BubbleContent, Button, Message, MessageContent, MessageHeader, MessageScroller } from "@magpie-ui/react";

const initial = [
  "We need a short update for the team.",
  "I will pull the open tasks.",
  "Include the review date and any blockers.",
  "The review is scheduled for Thursday.",
];

export default function MessageScrollerExample() {
  const [messages, setMessages] = useState(initial);

  return (
    <div style={{ display: "grid", justifyItems: "start", gap: 7 }}>
      <div style={{ width: "100%" }}>
        <MessageScroller aria-label="Planning conversation" initialPosition="start" viewportHeight={125}>
          {messages.map((message, index) => (
            <Message key={index} align={index % 2 === 0 ? "end" : "start"}>
              <MessageContent>
                <MessageHeader>{index % 2 === 0 ? "You" : "Mina Chen"}</MessageHeader>
                <Bubble><BubbleContent>{message}</BubbleContent></Bubble>
              </MessageContent>
            </Message>
          ))}
        </MessageScroller>
      </div>
      <Button size="sm" variant="outline" onClick={() => setMessages([...messages, `Update ${messages.length + 1}: Summary is ready.`])}>
        Append update
      </Button>
    </div>
  );
}
