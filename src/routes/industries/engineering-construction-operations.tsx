import { createFileRoute } from "@tanstack/react-router";
import { IndustryTemplate } from "../../components/ui/IndustryTemplate";
import { INDUSTRIES_DATA } from "../../data/industriesData";
import { buildStaticHead } from "../../data/seoMetadata";

export const Route = createFileRoute("/industries/engineering-construction-operations")({
  head: () => buildStaticHead("/industries/engineering-construction-operations"),
  component: () => <IndustryTemplate data={INDUSTRIES_DATA["engineering-construction-operations"]} />,
});
