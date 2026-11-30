<script lang="ts">
    import { t } from "../../i18n/store";
    import Title from "../library/typography/Title.svelte";
</script>

<header class="wrapper flex flex-col items-center justify-between gap-6 pt-6 md:flex-row">
    <div class="flex w-full flex-col gap-4">
        <Title level={1} variant="headline" color="secondary" class="text-balance">
            {$t("pages.taxCalculator.hero.title")}
        </Title>
        <p class="text-content text-base text-balance">
            {$t("pages.taxCalculator.hero.description")}
        </p>
    </div>
    <img
        class="max-h-80 min-h-40 rounded-3xl object-cover md:w-sm lg:w-xl xl:w-full"
        src="/images/tax-calculator/calc.png"
        alt={$t("pages.taxCalculator.hero.title")}
    />
</header>
