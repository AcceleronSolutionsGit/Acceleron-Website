import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/services/manageengine")({
  beforeLoad: () => {
    throw redirect({ to: "/service-category/manageengine", statusCode: 301 });
  },
  component: () => null,
});
