import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/skin/$")({
  server: {
    handlers: {
      ANY: () =>
        Response.json(
          { error: "Not Found" },
          { status: 404, headers: { "Cache-Control": "no-store" } },
        ),
    },
  },
});
