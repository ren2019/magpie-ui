import { useState } from "react";
import { Button, Direction, Tabs, TabsContent, TabsList, TabsTrigger } from "@magpie-ui/react";

export default function DirectionExample() {
  const [dir, setDir] = useState<"ltr" | "rtl">("rtl");

  return (
    <div style={{ display: "grid", gap: 8, justifyItems: "start" }}>
      <Button variant="outline" onClick={() => setDir(dir === "rtl" ? "ltr" : "rtl")}>
        {dir === "rtl" ? "Use left-to-right" : "Use right-to-left"}
      </Button>
      <Direction dir={dir} style={{ width: "100%" }}>
        <Tabs defaultValue="first">
          <TabsList aria-label="Layout preview">
            <TabsTrigger value="first">First</TabsTrigger>
            <TabsTrigger value="second">Second</TabsTrigger>
          </TabsList>
          <TabsContent value="first">First panel</TabsContent>
          <TabsContent value="second">Second panel</TabsContent>
        </Tabs>
      </Direction>
    </div>
  );
}
