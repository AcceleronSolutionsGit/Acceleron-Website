import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/services/$category/$service")({
  beforeLoad: ({ params }) => {
    throw redirect({
      to: "/service-category/$category/$service",
      params: {
        category: params.category,
        service: params.service,
      },
      statusCode: 301,
    });
  },
  component: () => null,
});
