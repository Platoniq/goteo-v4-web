export const GRANT_RESOLUTION_STATUSES = [
    "to_funding_review",
    "in_funding_review",
    "in_funding_review.to_change",
    "in_funding_review.to_review",
    "to_funding",
    "in_funding",
    "funding.paid",
] as const;

export type GrantResolutionStatus = (typeof GRANT_RESOLUTION_STATUSES)[number];

export function isGrantResolutionAvailable(status?: string): boolean {
    return (GRANT_RESOLUTION_STATUSES as readonly string[]).includes(status ?? "");
}

export function grantResolutionApiPath(projectId: number | string): string {
    return `/api/projects/${encodeURIComponent(String(projectId))}/grant-resolution`;
}
