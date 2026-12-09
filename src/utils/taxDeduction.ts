import { getDefaultCurrency } from "./consts";
import { isPositiveMoney, lte, subtractMoney } from "./money";

import type { Money } from "../openapi/client";

export type TaxPersonType = "physical" | "legal";

const FIRST_BAND_LIMIT: Money = { amount: 25000, currency: getDefaultCurrency() };
const FIRST_BAND_RATE = 0.8;
const REMAINDER_RATE = 0.4;

export function calculateDeduction(donation: Money, personType: TaxPersonType): Money {
    const currency = donation.currency ?? getDefaultCurrency();
    const amount = donation.amount ?? 0;

    if (!isPositiveMoney(donation)) return { amount: 0, currency };

    if (personType === "legal") {
        return { amount: Math.round(amount * REMAINDER_RATE), currency };
    }

    if (lte(donation, FIRST_BAND_LIMIT)) {
        return { amount: Math.round(amount * FIRST_BAND_RATE), currency };
    }

    const remainder = amount - FIRST_BAND_LIMIT.amount!;
    return {
        amount: Math.round(FIRST_BAND_LIMIT.amount! * FIRST_BAND_RATE + remainder * REMAINDER_RATE),
        currency,
    };
}

export function calculateRealCost(donation: Money, personType: TaxPersonType): Money {
    return subtractMoney(donation, calculateDeduction(donation, personType));
}
