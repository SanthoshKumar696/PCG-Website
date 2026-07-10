import { createFileRoute } from "@tanstack/react-router";
import { SectorPage } from "./automotive";

export const Route = createFileRoute("/marine")({
  head: () => ({ meta: [{ title: "Marine Lubricants — PCG" }] }),
  component: () => <SectorPage category="marine" />,
});
