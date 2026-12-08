import { createFileRoute } from "@tanstack/react-router";
import { IndustryTemplate } from "../../components/ui/IndustryTemplate";
import { INDUSTRIES_DATA } from "../../data/industriesData";
import { buildStaticHead } from "../../data/seoMetadata";

export const Route = createFileRoute("/industries/discrete-manufacturing")({
  head: () => buildStaticHead("/industries/discrete-manufacturing"),
  component: () => <IndustryTemplate data={INDUSTRIES_DATA["discrete-manufacturing"]} />,
});
