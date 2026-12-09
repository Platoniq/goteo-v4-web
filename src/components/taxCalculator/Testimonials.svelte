<script lang="ts">
    import { t } from "../../i18n/store";
    import Title from "../library/typography/Title.svelte";

    type TestimonialId = "infinit" | "oligopoly" | "llamas";

    interface Testimonial {
        id: TestimonialId;
        image: string;
        profileUrl?: string;
        projectUrl?: string;
    }

    const testimonials: Testimonial[] = [
        {
            id: "infinit",
            image: "/images/tax-calculator/infinit-1.jpg",
        },
        {
            id: "oligopoly",
            image: "/images/tax-calculator/oli-1.jpg",
            profileUrl: "https://www.goteo.org/user/profile/plataforma-nme",
            projectUrl: "https://www.goteo.org/project/oligopolyoff",
        },
        {
            id: "llamas",
            image: "/images/tax-calculator/llamas-1.jpg",
            projectUrl: "https://www.goteo.org/project/espana-en-llamas",
        },
    ];

    const itemKey = (id: TestimonialId, field: string) =>
        `pages.taxCalculator.testimonials.items.${id}.${field}`;
</script>

<section class="wrapper">
    <Title level={2} variant="section" color="secondary" class="mb-6 text-balance">
        {$t("pages.taxCalculator.testimonials.title")}
    </Title>
    <div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {#each testimonials as item (item.id)}
            <article
                class="border-grey flex flex-col gap-6 rounded-4xl border bg-white p-6 shadow-[0_1px_3px_0_rgba(0,0,0,0.1)]"
            >
                <img class="rounded-3xl" src={item.image} alt={$t(itemKey(item.id, "project"))} />
                <div>
                    {#if item.profileUrl}
                        <a
                            class="text-secondary text-base leading-6 font-bold hover:underline"
                            href={item.profileUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            {$t(itemKey(item.id, "name"))}
                        </a>
                    {:else}
                        <p class="text-secondary text-base leading-6 font-bold">
                            {$t(itemKey(item.id, "name"))}
                        </p>
                    {/if}
                    <div class="flex flex-col gap-2">
                        {#if item.projectUrl}
                            <h3 class="text-base leading-6 font-bold">
                                <a
                                    class="text-secondary hover:underline"
                                    href={item.projectUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    {$t(itemKey(item.id, "project"))}
                                </a>
                            </h3>
                        {:else}
                            <h3 class="text-secondary text-base leading-6 font-bold">
                                {$t(itemKey(item.id, "project"))}
                            </h3>
                        {/if}
                        <p class="text-content text-base leading-6">
                            “{$t(itemKey(item.id, "quote"))}”
                        </p>
                    </div>
                </div>
            </article>
        {/each}
    </div>
</section>
