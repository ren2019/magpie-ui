import {
  ContactRound, Flag, GalleryHorizontal, ListChecks, MessageSquare, MessagesSquare,
  PanelBottomOpen, Paperclip, Ratio, Route, ScrollText, SquareCode, UserRound,
} from "lucide-react";
import { example, props } from "./catalog-entry.ts";
import type { ComponentDoc } from "./catalog-entry.ts";

export const contentDocs: ComponentDoc[] = [
  {
    slug: "drawer", name: "Drawer", icon: PanelBottomOpen,
    description: "Open a task from the bottom edge and return to the current page when it closes.",
    behavior: "Drawer opens from the bottom. Use Escape, the close button, or an action in the panel to dismiss it. Focus returns to the trigger.",
    examples: [
      example("content/drawer", "Edit a file name", "Open the drawer, change the name, then save or cancel."),
    ],
    api: props([
      ["open / defaultOpen", "boolean", "false (uncontrolled)", "Control the drawer or choose its initial state."],
      ["onOpenChange", "(open: boolean) => void", "unset", "Respond when the drawer opens or closes."],
      ["DrawerTrigger.asChild", "boolean", "false", "Use an existing control as the trigger."],
      ["DrawerContent.closeLabel", "string", "Close drawer", "Name the built-in close button."],
    ]),
  },
  {
    slug: "avatar", name: "Avatar", icon: UserRound,
    description: "Identify a person or workspace with an image or fallback initials.",
    examples: [
      example("content/avatar", "Fallback initials", "Show initials when there is no profile photo, with the full name beside them."),
    ],
    api: props([
      ["AvatarImage.src", "string", "unset", "Supply the image URL."],
      ["AvatarImage.alt", "string", "unset", "Describe the image or use an empty string when nearby text names the person."],
      ["AvatarFallback.delayMs", "number", "unset", "Wait for a slow image before showing initials."],
    ]),
  },
  {
    slug: "aspect-ratio", name: "Aspect Ratio", symbol: "AspectRatio", icon: Ratio,
    description: "Keep media and previews at a fixed proportion as their width changes.",
    examples: [
      example("content/aspect-ratio", "Square and wide frames", "Switch between 16:9 and 1:1 to compare the space each frame reserves."),
    ],
    api: props([
      ["ratio", "number", "1", "Set the ratio of width to height."],
      ["children", "ReactNode", "unset", "Provide the media or content inside the frame."],
    ]),
  },
  {
    slug: "carousel", name: "Carousel", icon: GalleryHorizontal,
    description: "Browse an ordered set of slides one at a time.",
    behavior: "Use the previous and next buttons or focus the slide and press Left or Right. Home and End jump to the first and last slides.",
    examples: [
      example("content/carousel", "Project views", "Use the controls to compare three ways to see the same projects."),
    ],
    api: props([
      ["items", "readonly CarouselItem[]", "required", "Provide slides with a stable ID and rendered content."],
      ["activeIndex / defaultActiveIndex", "number", "0 (uncontrolled)", "Select a slide by its zero-based index."],
      ["onActiveIndexChange", "(index: number) => void", "unset", "Respond when the navigation changes the active slide."],
      ["loop", "boolean", "false", "Wrap from the last slide to the first and back."],
      ["previousLabel / nextLabel", "string", "Previous slide / Next slide", "Set the navigation labels."],
    ]),
  },
  {
    slug: "hover-card", name: "Hover Card", symbol: "HoverCard", icon: ContactRound,
    description: "Preview extra information without leaving the current page.",
    behavior: "Keep essential information and actions accessible from the trigger.",
    examples: [
      example("content/hover-card", "Profile preview", "Hover over the name for a preview or activate it to show the same details inline."),
    ],
    api: props([
      ["open / defaultOpen", "boolean", "false (uncontrolled)", "Control the card or set its initial state."],
      ["openDelay / closeDelay", "number", "700 / 300", "Set the delay in milliseconds before opening or closing."],
      ["HoverCardTrigger.asChild", "boolean", "false", "Use an existing link or button as the trigger."],
      ["HoverCardContent.sideOffset", "number", "7", "Set the distance from the trigger."],
    ]),
  },
  {
    slug: "code-block", name: "Code Block", symbol: "CodeBlock", icon: SquareCode,
    description: "Display a named code sample with a copy action.",
    examples: [
      example("content/code-block", "Project configuration", "Copy the TypeScript sample to reuse it in an editor."),
    ],
    api: props([
      ["code", "string", "required", "Supply the text shown and copied."],
      ["language / filename", "string", "unset", "Label the code and give the snippet a filename."],
      ["wrap", "boolean", "false", "Wrap long lines inside the block."],
      ["onCopy", "(code: string) => void | Promise<void>", "unset", "Provide a copy action. The browser clipboard is used by default."],
    ]),
  },
  {
    slug: "message", name: "Message", icon: MessagesSquare,
    description: "Lay out a conversation row with an avatar, sender, content, and footer.",
    examples: [
      example("content/message", "Conversation rows", "Place incoming and outgoing messages on opposite sides of the conversation."),
    ],
    api: {
      columns: ["Part or prop", "Type", "Use"],
      rows: [
        ["align", "start | end", "Place the message at the start or end of the row. Defaults to start."],
        ["MessageAvatar", "div", "Place an avatar beside the message."],
        ["MessageContent", "div", "Group the header, surface, and actions."],
        ["MessageHeader / MessageFooter", "header / footer", "Show the sender and supporting details such as time or actions."],
        ["MessageGroup", "div", "Stack conversation rows with consistent spacing."],
      ],
    },
  },
  {
    slug: "trace", name: "Trace", icon: Route,
    description: "Show the ordered steps and outcomes of a task.",
    examples: [
      example("content/trace", "Retry a failed step", "Expand a step’s details, then retry the archive operation."),
    ],
    api: props([
      ["steps", "readonly TraceStep[]", "required", "List steps in execution order with stable IDs and labels."],
      ["TraceStep.status", "queued | running | complete | error", "required", "Communicate the state using both text and a marker."],
      ["TraceStep.details", "ReactNode", "unset", "Add information the reader can expand."],
    ]),
  },
  {
    slug: "attachment", name: "Attachment", icon: Paperclip,
    description: "Show a file or image with its metadata, transfer status, and actions.",
    examples: [
      example("content/attachment", "Files with actions", "Remove and restore a file. Compare it with a file that is still uploading."),
    ],
    api: props([
      ["name / href", "string", "name required", "Display the file name. An optional destination makes the name a link."],
      ["description / media", "ReactNode", "unset", "Show metadata and a thumbnail or icon."],
      ["actions", "ReactNode", "unset", "Pass actions such as remove, retry, or download."],
      ["state", "AttachmentState", "unset", "Represent a ready file, an upload, or an error message."],
    ]),
  },
  {
    slug: "bubble", name: "Bubble", icon: MessageSquare,
    description: "Show the message surface and its optional actions.",
    examples: [
      example("content/bubble", "Message surfaces", "Compare filled and outlined bubbles. Save the first message to change its action state."),
    ],
    api: props([
      ["variant", "default | outline | muted", "default", "Choose the surface style."],
      ["BubbleContent.children", "ReactNode", "unset", "Render the message body."],
      ["BubbleActions.children", "ReactNode", "unset", "Supply actions such as save or copy."],
    ]),
  },
  {
    slug: "marker", name: "Marker", icon: Flag,
    description: "Separate conversation turns or show system updates in the flow.",
    examples: [
      example("content/marker", "Date, note, and status", "Compare a date separator, a workspace note, and a live review status."),
    ],
    api: props([
      ["variant", "status | note | separator", "status", "Choose the kind of update or separator."],
      ["children", "ReactNode", "unset", "Provide the marker text and optional leading icon."],
      ["role", "ARIA role", "status for the status variant", "Override how assistive technology handles the marker."],
    ]),
  },
  {
    slug: "message-scroller", name: "Message Scroller", symbol: "MessageScroller", icon: ScrollText,
    description: "Keep a conversation readable as messages arrive and let readers jump to the latest.",
    examples: [
      example("content/message-scroller", "Follow transcript updates", "Jump to the latest message and append an update. Scroll back up to keep reading earlier messages."),
    ],
    api: props([
      ["follow", "boolean", "true", "Stay at the latest message when new content arrives while already at the end."],
      ["initialPosition", "start | end", "end", "Choose where reading starts."],
      ["viewportHeight", "number | string", "200", "Set the scrollable height using pixels or a CSS length."],
      ["latestLabel", "string", "Jump to latest", "Name the action that scrolls to the end."],
      ["children", "ReactNode", "unset", "Render host-managed transcript content."],
    ]),
  },
  {
    slug: "questionnaire", name: "Questionnaire", icon: ListChecks,
    description: "Collect answers one question at a time, including required steps and optional notes.",
    examples: [
      example("content/questionnaire", "Project setup", "Select who can see the project, then answer or skip the optional question."),
    ],
    api: props([
      ["questions", "readonly QuestionnaireQuestion[]", "required", "Provide single-choice, multiple-choice, or text questions in order."],
      ["value / defaultValue", "QuestionnaireAnswers", "{} (uncontrolled)", "Control answers or populate initial responses by question ID."],
      ["onValueChange", "(answers: QuestionnaireAnswers) => void", "unset", "Read answer changes as the user completes the form."],
      ["onSubmit", "(answers: QuestionnaireAnswers) => void", "required", "Receive the validated answers at the last step."],
      ["QuestionnaireQuestion.validate", "(answer) => string | undefined", "unset", "Return an error for an answer that needs correction."],
    ]),
  },
];
