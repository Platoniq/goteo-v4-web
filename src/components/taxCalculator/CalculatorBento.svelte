<script lang="ts">
    import { locale, t } from "../../i18n/store";
    import { formatCurrency } from "../../utils/currencies";
    import { calculateDeduction, calculateRealCost } from "../../utils/taxDeduction";
    import CurrencyInput from "../library/inputs/CurrencyInput.svelte";
    import Select from "../library/inputs/Select.svelte";
    import Thtml from "../library/typography/Thtml.svelte";
    import Title from "../library/typography/Title.svelte";

    import type { Money } from "../../openapi/client";
    import type { TaxPersonType } from "../../utils/taxDeduction";

    const currency = "EUR";

    let donation = $state<Money>({ amount: 10000, currency });
    let personType = $state<TaxPersonType>("physical");

    const deduction = $derived(calculateDeduction(donation, personType));
    const realCost = $derived(calculateRealCost(donation, personType));
    const formattedAmount = $derived(formatCurrency(donation, { locale: $locale }));
    const formattedDeduction = $derived(formatCurrency(deduction, { locale: $locale }));
    const formattedCost = $derived(formatCurrency(realCost, { locale: $locale }));
</script>

<section
    class="wrapper grid grid-cols-1 items-stretch justify-center gap-6 xl:grid-cols-3 xl:grid-rows-2"
>
    <form
        onsubmit={(event) => event.preventDefault()}
        class="border-grey grid items-center gap-6 rounded-3xl border bg-white p-10 shadow-sm xl:col-span-2 xl:row-span-1"
    >
        <Title level={3} variant="subsection" color="secondary" class="self-start">
            {$t("pages.taxCalculator.calculator.title")}
        </Title>
        <div class="flex flex-col justify-between gap-4">
            <CurrencyInput
                amount={donation.amount}
                {currency}
                labelText={$t("pages.taxCalculator.calculator.amountLabel")}
                onInput={(value) => (donation = value)}
            />
            <Select
                bind:value={personType}
                labelText={$t("pages.taxCalculator.calculator.personTypeLabel")}
            >
                <option value="physical"
                    >{$t("pages.taxCalculator.calculator.personTypes.physical")}</option
                >
                <option value="legal"
                    >{$t("pages.taxCalculator.calculator.personTypes.legal")}</option
                >
            </Select>
        </div>
    </form>
    <article
        class="border-variant1 bg-purple-soft grid items-center justify-between gap-7 rounded-3xl border p-10 shadow-sm xl:col-start-3"
    >
        <div class="text-secondary flex flex-col items-center justify-start gap-2 font-bold">
            <div class="self-start">
                <Title level={3} variant="section" color="secondary" class="leading-10">
                    {$t("pages.taxCalculator.calculator.result.title", { amount: formattedAmount })}
                </Title>
                <p class="text-[56px] leading-16">
                    {formattedDeduction}
                </p>
            </div>
            <p class="self-start text-2xl leading-8">
                {$t("pages.taxCalculator.calculator.result.realCost", { cost: formattedCost })}
            </p>
        </div>
        <p class="text-sm leading-4 font-normal text-black">
            <strong class="font-bold">
                {$t("pages.taxCalculator.calculator.result.disclaimerLabel")}
            </strong>
            {$t("pages.taxCalculator.calculator.result.disclaimer")}
        </p>
    </article>
    <article
        class="border-variant1 bg-purple-soft grid h-fit rounded-3xl border p-10 shadow-sm xl:col-span-2 xl:row-start-2"
    >
        <div class="flex flex-col gap-2">
            <Title level={3} variant="subsection">
                {$t("pages.taxCalculator.lawChanges.title")}
            </Title>
            <div class="text-content text-base leading-6">
                <Thtml key="pages.taxCalculator.lawChanges.description" />
            </div>
        </div>
    </article>
    <article
        class="border-variant1 bg-purple-soft grid h-fit items-center justify-center gap-2 rounded-3xl border p-10 shadow-sm xl:col-start-3 xl:row-start-2 xl:items-start"
    >
        <div class="flex flex-col gap-2">
            <Title level={3} variant="subsection">
                {$t("pages.taxCalculator.recurring.title")}
            </Title>
            <p class="text-content text-base leading-6">
                {$t("pages.taxCalculator.recurring.description")}
            </p>
        </div>
    </article>
</section>
