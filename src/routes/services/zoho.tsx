import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/services/zoho")({
  beforeLoad: () => {
    throw redirect({ to: "/service-category/zoho", statusCode: 301 });
  },
  component: () => null,
});
