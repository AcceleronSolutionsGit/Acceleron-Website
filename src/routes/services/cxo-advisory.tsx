import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/services/cxo-advisory")({
  beforeLoad: () => {
    throw redirect({
      to: "/service-category/$category/$service",
      params: {
        category: "it-custom-solutions",
        service: "it-system-audits",
      },
      statusCode: 301,
    });
  },
  component: () => null,
});
