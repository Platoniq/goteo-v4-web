import { getSession } from "../../../../auth/session";

import type { APIRoute } from "astro";

export const GET: APIRoute = async ({ params, request, cookies }) => {
    const { id } = params;
    if (!id) {
        return new Response(JSON.stringify({ error: "Missing project id" }), {
            status: 400,
            headers: { "Content-Type": "application/json" },
        });
    }

    const session = await getSession(cookies);
    if (!session?.token?.asHttpHeaders) {
        return new Response(JSON.stringify({ error: "Unauthorized" }), {
            status: 401,
            headers: { "Content-Type": "application/json" },
        });
    }

    const url = `${import.meta.env.PUBLIC_API_URL}/v4/projects/${encodeURIComponent(id)}/grant_resolution`;
    const response = await fetch(url, {
        headers: {
            ...(session.token.asHttpHeaders as Record<string, string>),
            Accept: request.headers.get("accept") ?? "application/pdf",
        },
    });

    const body = await response.arrayBuffer();
    const headers = new Headers();
    const contentType = response.headers.get("content-type");
    const contentDisposition = response.headers.get("content-disposition");

    if (contentType) {
        headers.set("Content-Type", contentType);
    }
    if (contentDisposition) {
        headers.set("Content-Disposition", contentDisposition);
    }
    headers.set("Cache-Control", "no-store");

    return new Response(body, {
        status: response.status,
        statusText: response.statusText,
        headers,
    });
};
