import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "@/index.css";
import TermsPage from "@/pages/TermsPage";

const el = document.getElementById("root")!;
const app = (
  <StrictMode>
    <TermsPage />
  </StrictMode>
);
// The built HTML is prerendered (scripts/prerender.mjs); in dev the root is empty.
if (el.hasChildNodes()) hydrateRoot(el, app);
else createRoot(el).render(app);
