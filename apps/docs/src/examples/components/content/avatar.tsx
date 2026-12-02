import { Avatar, AvatarFallback, AvatarImage } from "@magpie-ui/react";

export default function AvatarExample() {
  return (
    <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
      <Avatar>
        <AvatarImage alt="Mina Chen" />
        <AvatarFallback aria-hidden="true">MC</AvatarFallback>
      </Avatar>
      <span>Mina Chen</span>
    </div>
  );
}
