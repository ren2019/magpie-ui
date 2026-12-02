import { useState } from "react";
import { Button, ButtonGroup } from "@magpie-ui/react";

export default function ButtonGroupExample() {
  const [page, setPage] = useState(2);

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 9, flexWrap: "wrap" }}>
      <ButtonGroup aria-label="Record navigation">
        <Button size="sm" variant="outline" disabled={page === 1} onClick={() => setPage(page - 1)}>Previous</Button>
        <Button size="sm" variant="outline" disabled={page === 3} onClick={() => setPage(page + 1)}>Next</Button>
      </ButtonGroup>
      <span role="status">Record {page} of 3</span>
    </div>
  );
}
