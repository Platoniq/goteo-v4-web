<script lang="ts">
    import { t } from "../../../i18n/store";
    import { downloadResponse } from "../../../utils/downloadFile";
    import { grantResolutionApiPath } from "../../../utils/grantResolution";
    import Download from "../../icons/actions/Download.svelte";
    import Spinner from "../../icons/status/Spinner.svelte";
    import Button from "../../library/buttons/Button.svelte";
    import Toast from "../../library/feedback/Toast.svelte";

    import type { Project } from "../../../openapi/client";

    let { project }: { project: Project } = $props();

    let isLoading = $state(false);
    let showError = $state(false);
    let errorMessage = $state("");

    async function download() {
        if (!project.id || isLoading) return;

        isLoading = true;
        showError = false;

        try {
            const response = await fetch(grantResolutionApiPath(project.id), {
                headers: { Accept: "application/pdf" },
            });

            if (!response.ok) {
                const contentType = response.headers.get("content-type") ?? "";
                let message = $t("pages.project.manage.grantResolution.error.generic");

                if (contentType.includes("application/json")) {
                    const body = (await response.json().catch(() => null)) as Record<
                        string,
                        unknown
                    > | null;
                    const detail = [body?.description, body?.detail, body?.error].find(
                        (value): value is string => typeof value === "string" && value.length > 0,
                    );
                    if (detail) {
                        message = detail;
                    } else if (response.status === 422) {
                        message = $t("pages.project.manage.grantResolution.error.unprocessable");
                    }
                } else if (response.status === 401 || response.status === 403) {
                    message = $t("pages.project.manage.grantResolution.error.unauthorized");
                } else if (response.status === 422) {
                    message = $t("pages.project.manage.grantResolution.error.unprocessable");
                }

                throw new Error(message);
            }

            await downloadResponse(response, `resolucion-ayuda-${project.id}.pdf`);
        } catch (error) {
            errorMessage =
                error instanceof Error
                    ? error.message
                    : $t("pages.project.manage.grantResolution.error.generic");
            showError = true;
        } finally {
            isLoading = false;
        }
    }
</script>

<Button kind="secondary" onclick={download} disabled={isLoading}>
    {#if isLoading}
        <Spinner width="20px" height="20px" class="text-secondary" />
        <span>{$t("pages.project.manage.grantResolution.downloading")}</span>
    {:else}
        <Download width="20" height="20" class="text-secondary" />
        <span>{$t("pages.project.manage.grantResolution.download")}</span>
    {/if}
</Button>

<Toast variant="error" bind:showToast={showError}>
    <span class="font-bold">{$t("pages.project.manage.grantResolution.error.title")}</span>
    <span class="block text-sm">{errorMessage}</span>
</Toast>
