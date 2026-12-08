import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/services/software-development")({
  beforeLoad: () => {
    throw redirect({ to: "/service-category/software-development", statusCode: 301 });
  },
  component: () => null,
});
