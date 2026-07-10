import { createFileRoute } from "@tanstack/react-router";
import { SectorPage } from "./automotive";

export const Route = createFileRoute("/industrial")({
  head: () => ({ meta: [{ title: "Industrial Lubricants — PCG" }] }),
  component: () => <SectorPage category="industrial" />,
});
