import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@magpie-ui/react/styles.css";
import "./catalog.css";
import "./appearance.css";
import { Catalog } from "./catalog";

const container = document.getElementById("root");
if (container) {
  createRoot(container).render(<StrictMode><Catalog /></StrictMode>);
}
