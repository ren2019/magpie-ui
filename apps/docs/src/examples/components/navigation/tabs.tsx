import { useId } from "react";
import { Input, Label, Tabs, TabsContent, TabsList, TabsTrigger, Typography } from "@magpie-ui/react";

export default function TabsExample() {
  const field = useId();

  return (
    <Tabs defaultValue="profile">
      <TabsList aria-label="Account settings">
        <TabsTrigger value="profile">Profile</TabsTrigger>
        <TabsTrigger value="access">Access</TabsTrigger>
      </TabsList>
      <TabsContent value="profile">
        <div style={{ display: "grid", gap: 4, maxWidth: "15rem" }}>
          <Label htmlFor={field}>Display name</Label>
          <Input id={field} defaultValue="Avery Lee" />
        </div>
      </TabsContent>
      <TabsContent value="access">
        <Typography variant="p">Only workspace owners can invite members.</Typography>
      </TabsContent>
    </Tabs>
  );
}
