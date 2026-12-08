import { createFileRoute, redirect } from "@tanstack/react-router";
import { getSubServiceBySlug } from "../../data/servicesData";

export const Route = createFileRoute("/services/detail/$slug")({
  beforeLoad: ({ params }) => {
    const data = getSubServiceBySlug(params.slug);
    if (data) {
      throw redirect({
        to: "/service-category/$category/$service",
        params: {
          category: data.categorySlug,
          service: data.slug,
        },
        statusCode: 301,
      });
    }
    throw redirect({ to: "/service-category", statusCode: 301 });
  },
  component: () => null,
});
