import {
  Avatar, AvatarFallback, Bubble, BubbleContent, Message, MessageAvatar,
  MessageContent, MessageFooter, MessageGroup, MessageHeader,
} from "@magpie-ui/react";

export default function MessageExample() {
  return (
    <MessageGroup>
      <Message>
        <MessageAvatar><Avatar><AvatarFallback aria-hidden="true">MC</AvatarFallback></Avatar></MessageAvatar>
        <MessageContent>
          <MessageHeader>Mina Chen</MessageHeader>
          <Bubble variant="muted"><BubbleContent>Could you confirm the review date?</BubbleContent></Bubble>
          <MessageFooter><time dateTime="09:31">9:31 AM</time></MessageFooter>
        </MessageContent>
      </Message>
      <Message align="end">
        <MessageContent>
          <MessageHeader>You</MessageHeader>
          <Bubble><BubbleContent>Thursday after the team sync.</BubbleContent></Bubble>
          <MessageFooter><time dateTime="09:34">9:34 AM</time></MessageFooter>
        </MessageContent>
      </Message>
    </MessageGroup>
  );
}
