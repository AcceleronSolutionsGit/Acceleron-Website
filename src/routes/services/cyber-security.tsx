import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/services/cyber-security")({
  beforeLoad: () => {
    throw redirect({
      to: "/service-category/$category/$service",
      params: {
        category: "it-custom-solutions",
        service: "network-security-implementation",
      },
      statusCode: 301,
    });
  },
  component: () => null,
});
