// Model results for "Two Million More".
// data.json is produced by scripts/build_article_data.py in the canada-immigration-counterfactual
// repository and copied here unchanged apart from dropping fields the page does not use.
import raw from './data.json';

export type GroupKey = 'owners in 2015' | 'renters in 2015' | 'earlier immigrants' | 'born 1996-2040';
export type HousingKey = 'none' | 'realistic' | 'in_time';
export type CapitalKey = 'as_was' | 'keeps_pace';
export type ArrivalsKey = 'as_was' | 'permanent';

export interface LeverRow extends Record<GroupKey, number> {
    housing: HousingKey;
    capital: CapitalKey;
    arrivals: ArrivalsKey;
    total_2015_residents_bn: number;
    total_young_bn: number;
    rent_2024: number;
    gdp_pc_2024: number;
    gdp_pc_2040: number;
}

export interface LedgerCell {
    from: number;
    dollars: number[];
    percent: number[];
}

interface Data {
    population: { year: number; actual: number; trend: number }[];
    rents: { year: number; actual: number; realistic: number; in_time: number }[];
    levers: LeverRow[];
    ledger: Record<string, Record<string, LedgerCell>>;
    productivity: ({ gamma: number } & Record<GroupKey, number>)[];
    headline: {
        gap_2026_millions: number;
        rent_2024: number;
        gdp_pc_2024: number;
        young_share_gaining_without_spillovers: number;
        renters_share_gaining: number;
    };
}

export const DATA = raw as unknown as Data;

export const GROUPS: { key: GroupKey; label: string; short: string; detail: string }[] = [
    { key: 'owners in 2015', label: 'Owned a home in 2015', short: 'Homeowners', detail: 'People who owned their home in 2015' },
    { key: 'renters in 2015', label: 'Rented in 2015', short: 'Renters', detail: 'People who rented, or lived with family, in 2015' },
    { key: 'earlier immigrants', label: 'Immigrated before 2016', short: 'Earlier immigrants', detail: 'Immigrants who were already living here in 2015' },
    { key: 'born 1996-2040', label: 'Born from 1996 on', short: 'Younger Canadians', detail: 'Canadians who reached adulthood after 2015' },
];

export const HOUSING_LABELS: Record<HousingKey, string> = {
    none: 'As it happened',
    realistic: 'Most responsive cities',
    in_time: 'Built in time',
};

export const CAPITAL_LABELS: Record<CapitalKey, string> = {
    as_was: 'As it happened',
    keeps_pace: 'Keeps pace with workers',
};

export const ARRIVALS_LABELS: Record<ArrivalsKey, string> = {
    as_was: 'As they happened',
    permanent: 'As permanent residents',
};

export function lever(h: HousingKey, c: CapitalKey, a: ArrivalsKey): LeverRow {
    const row = DATA.levers.find((r) => r.housing === h && r.capital === c && r.arrivals === a);
    if (!row) throw new Error(`missing lever combination ${h} ${c} ${a}`);
    return row;
}

export const ACTUAL = lever('none', 'as_was', 'as_was');

/** One person's lifetime change, or null if the model has no cell for them. */
export function personal(
    key: string,
    birthYear: number,
    h: HousingKey = 'none',
    c: CapitalKey = 'as_was',
    a: ArrivalsKey = 'as_was',
): { dollars: number; percent: number } | null {
    const cell = DATA.ledger[`${h}|${c}|${a}`]?.[key];
    if (!cell) return null;
    const i = birthYear - cell.from;
    if (i < 0 || i >= cell.dollars.length) return null;
    return { dollars: cell.dollars[i], percent: cell.percent[i] };
}

const nf = new Intl.NumberFormat('en-CA', { maximumFractionDigits: 0 });

/** "+$8,900", "−$5,900" or "$0", using a true minus sign. */
export function money(x: number): string {
    const r = Math.round(x / 100) * 100;
    if (r === 0) return '$0';
    return `${r > 0 ? '+' : '−'}$${nf.format(Math.abs(r))}`;
}

export function signedPct(x: number, digits = 1): string {
    const v = x.toFixed(digits);
    if (Number(v) === 0) return `${(0).toFixed(digits)}%`;
    return `${x > 0 ? '+' : '−'}${Math.abs(x).toFixed(digits)}%`;
}
