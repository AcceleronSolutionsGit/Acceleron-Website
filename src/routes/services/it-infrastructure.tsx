import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/services/it-infrastructure")({
  beforeLoad: () => {
    throw redirect({ to: "/service-category/it-infrastructure", statusCode: 301 });
  },
  component: () => null,
});
