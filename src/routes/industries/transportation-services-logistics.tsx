import { createFileRoute } from "@tanstack/react-router";
import { IndustryTemplate } from "../../components/ui/IndustryTemplate";
import { INDUSTRIES_DATA } from "../../data/industriesData";
import { buildStaticHead } from "../../data/seoMetadata";

export const Route = createFileRoute("/industries/transportation-services-logistics")({
  head: () => buildStaticHead("/industries/transportation-services-logistics"),
  component: () => <IndustryTemplate data={INDUSTRIES_DATA["transportation-services-logistics"]} />,
});
