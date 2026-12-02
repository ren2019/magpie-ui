import { useState } from "react";
import { Pagination, Typography } from "@magpie-ui/react";

export default function PaginationExample() {
  const [page, setPage] = useState(3);

  return (
    <div style={{ display: "grid", gap: 6 }}>
      <Typography role="status" variant="muted">Page {page} of 8</Typography>
      <Pagination page={page} pageCount={8} onPageChange={setPage} label="Activity pages" />
    </div>
  );
}
