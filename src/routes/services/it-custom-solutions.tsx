import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/services/it-custom-solutions")({
  beforeLoad: () => {
    throw redirect({ to: "/service-category/it-custom-solutions", statusCode: 301 });
  },
  component: () => null,
});
