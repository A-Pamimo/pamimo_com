'use client';

import { useMemo, useState } from 'react';
import s from '../tm.module.css';
import LineChart, { Legend, Series } from '../charts/LineChart';
import GroupBars from '../charts/GroupBars';
import { ACTUAL, DATA, GROUPS, money } from '../data';

const NAVY = 'var(--tm-navy)';
const MAROON = 'var(--tm-maroon)';
const GREY = 'var(--tm-grey)';

export function Surge() {
    const series: Series[] = [
        { key: 'actual', label: 'Actual population', color: MAROON },
        { key: 'trend', label: '1995 to 2015 pace', color: NAVY, dash: '6 5' },
    ];
    const gap = DATA.headline.gap_2026_millions;
    return (
        <section id="tm-surge" className={s.section} aria-labelledby="tm-surge-h">
            <div className={s.inner}>
                <div className={s.header}>
                    <div className={s.eyebrow}>01 · The surge</div>
                    <h2 id="tm-surge-h" className={s.title}>Two million more people</h2>
                </div>
                <div className={s.prose}>
                    <p>
                        Between 1995 and 2015, Canada&rsquo;s population grew by about 1 percent a year. Then it sped up. By July 2026
                        the country had about {gap.toFixed(1)} million more people than the old pace would have produced. Most of the
                        difference was temporary residents, meaning international students, temporary foreign workers and asylum
                        claimants. Permanent immigration, the part that governments set yearly targets for, stayed close to its earlier
                        trend.
                    </p>
                </div>
                <figure className={s.figure} style={{ marginTop: '2.5rem' }}>
                    <div className={s.figHead}>
                        <div>
                            <div className={s.figTitle}>Canada&rsquo;s population and its 1995 to 2015 pace</div>
                            <div className={s.figSub}>Millions of people on 1 July. Hover or tap the chart to read a year.</div>
                        </div>
                    </div>
                    <Legend series={series} />
                    <LineChart
                        rows={DATA.population}
                        x="year"
                        series={series}
                        yFormat={(v) => `${v.toFixed(0)}M`}
                        tipFormat={(v) => `${v.toFixed(1)} million`}
                        yDomain={[28, 43]}
                        yTicks={[30, 34, 38, 42]}
                        xTicks={[1995, 2000, 2005, 2010, 2015, 2020, 2026]}
                        shadeBetween={['actual', 'trend']}
                        annotate={{ x: 2015, label: 'Surge begins' }}
                        ariaLabel={`Line chart. Canada's population rose from about 29 million in 1995 to 41.8 million in 2026, about ${gap.toFixed(1)} million above the 1995 to 2015 pace.`}
                    />
                    <figcaption className={s.figNote}>
                        Source: Statistics Canada, quarterly population estimates. The pace line extends 1995 to 2015 growth. Shading
                        marks the gap, which reaches {gap.toFixed(1)} million people in 2026.
                    </figcaption>
                </figure>
                <div className={s.prose} style={{ marginTop: '2.5rem' }}>
                    <p>
                        Whether that growth made Canadians better or worse off has no single answer, because it depends on who you are.
                        So I built a model of the Canadian economy that follows every age group from 2015 onward and ran it twice. The
                        first run has the people who actually arrived, and the second holds population to its earlier pace. Comparing the
                        two shows how the economy changed, and it also shows who carried the change.
                    </p>
                </div>
            </div>
        </section>
    );
}

type RentKey = 'actual' | 'realistic' | 'in_time';

export function Rents() {
    const [focus, setFocus] = useState<RentKey>('actual');
    const base: Series[] = [
        { key: 'actual', label: 'As it happened', color: MAROON },
        { key: 'realistic', label: 'Most responsive cities', color: GREY, dash: '2 4', width: 2.5 },
        { key: 'in_time', label: 'Built in time', color: NAVY, dash: '7 5' },
    ];
    const series = base.map((x) => ({ ...x, dim: x.key !== focus && focus !== 'actual' && x.key !== 'actual' }));
    const peak = useMemo(() => {
        const r = DATA.rents.find((d) => d.year === 2024)!;
        return r;
    }, []);
    const notes: Record<RentKey, string> = {
        actual: `On the actual path, real rent in 2024 sits ${peak.actual.toFixed(1)} percent above the slower path.`,
        realistic: `Building at the pace of Canada's most responsive cities trims the 2024 gap to ${peak.realistic.toFixed(1)} percent.`,
        in_time: `With homes built in time, the gap peaks at ${peak.in_time.toFixed(1)} percent in 2024 and then fades.`,
    };
    return (
        <section id="tm-rents" className={s.section} aria-labelledby="tm-rents-h">
            <div className={s.inner}>
                <div className={s.header}>
                    <div className={s.eyebrow}>02 · Housing</div>
                    <h2 id="tm-rents-h" className={s.title}>Rents took the hit</h2>
                </div>
                <div className={s.prose}>
                    <p>
                        The largest difference between the two runs is in housing. More people competing for roughly the same number of
                        homes pushed rents in 2024 {`about ${Math.round(peak.actual)} percent above where they would otherwise have been.`}{' '}
                        House prices rose much less, by about 4 percent, because a house price is a bet on the future and buyers expect
                        construction to catch up eventually. Renters do not get to wait for that, since they pay today&rsquo;s rent today.
                    </p>
                    <p>
                        That also makes the outcome something that could have been changed. The chart adds two alternatives in which
                        exactly the same people arrive, but homes are built to meet them. In one, building follows the pace of
                        Canada&rsquo;s most responsive cities, and in the other it keeps up.
                    </p>
                </div>
                <figure className={s.figure} style={{ marginTop: '2.5rem' }}>
                    <div className={s.figHead}>
                        <div>
                            <div className={s.figTitle}>Real rent compared with the slower-growth path</div>
                            <div className={s.figSub}>Percent difference. Choose a building path to compare it with what happened.</div>
                        </div>
                        <div className={s.seg} role="group" aria-label="Building path">
                            {base.map((b) => (
                                <button key={b.key} type="button" className={s.segBtn} aria-pressed={focus === b.key} onClick={() => setFocus(b.key as RentKey)}>
                                    {b.label}
                                </button>
                            ))}
                        </div>
                    </div>
                    <Legend series={series} />
                    <LineChart
                        rows={DATA.rents}
                        x="year"
                        series={series}
                        yFormat={(v) => `${v > 0 ? '+' : v < 0 ? '−' : ''}${Math.abs(v).toFixed(0)}%`}
                        tipFormat={(v) => `${v > 0 ? '+' : v < 0 ? '−' : ''}${Math.abs(v).toFixed(1)}%`}
                        yDomain={[-2, 14]}
                        yTicks={[0, 4, 8, 12]}
                        xTicks={[2015, 2020, 2025, 2030, 2035, 2040, 2045]}
                        zeroLine
                        ariaLabel="Line chart of real rent compared with the slower path, 2015 to 2045, for three building paths."
                    />
                    <p className={s.readout} aria-live="polite">{notes[focus]}</p>
                    <figcaption className={s.figNote}>
                        &ldquo;Most responsive cities&rdquo; applies the supply response of Canada&rsquo;s median city (Paix&atilde;o, 2021),
                        with building planned from 2015. &ldquo;Built in time&rdquo; lets construction keep pace at close to constant cost.
                    </figcaption>
                </figure>
                <div className={s.prose} style={{ marginTop: '2.5rem' }}>
                    <p>
                        Even with homes built in time, rents rise about {Math.round(peak.in_time)} percent at the 2024 peak. Homes take
                        a year to build, and the 2023 to 2024 inflow was larger than any building industry could absorb in a single year.
                        After that peak, though, rents settle back close to where they would have been.
                    </p>
                </div>
            </div>
        </section>
    );
}

export function Winners() {
    const bars = GROUPS.map((g) => ({ key: g.key, label: g.label, value: ACTUAL[g.key] }));
    return (
        <section id="tm-winners" className={s.section} aria-labelledby="tm-winners-h">
            <div className={s.inner}>
                <div className={s.header}>
                    <div className={s.eyebrow}>03 · Distribution</div>
                    <h2 id="tm-winners-h" className={s.title}>Who gained and who lost</h2>
                </div>
                <div className={s.twoCol}>
                    <div className={s.prose}>
                        <p>
                            When rents rise faster than house prices, what matters most is whether you owned a home. On the actual path,
                            someone who owned a home in 2015 comes out about {money(ACTUAL['owners in 2015']).slice(1)} ahead over their
                            lifetime, because what they own went up in value. Someone who rented in 2015 comes out about{' '}
                            {money(ACTUAL['renters in 2015']).slice(1)} behind, having paid the higher rents without owning anything that
                            rose with them.
                        </p>
                        <p>
                            Canadians born from 1996 onward lose about {money(ACTUAL['born 1996-2040']).slice(1)} each. They enter
                            adulthood facing higher rents, and lower taxes make up only part of the difference.
                        </p>
                        <p>
                            Added up and valued in 2015, people living here at the time gain about ${ACTUAL.total_2015_residents_bn}{' '}
                            billion in total, and Canadians born from 1996 to 2040 lose about ${Math.abs(ACTUAL.total_young_bn)} billion.
                            Much of what homeowners gained was paid for by younger buyers and renters.
                        </p>
                    </div>
                    <figure className={s.figure}>
                        <div className={s.figTitle}>Lifetime change per person, actual path</div>
                        <div className={s.figSub} style={{ marginBottom: '1.25rem' }}>2017 dollars, compared with the slower-growth path</div>
                        <GroupBars bars={bars} limit={15000} />
                        <figcaption className={s.figNote}>
                            Lifetime change counts everything a person earns, receives and owns over the rest of their life, discounted at
                            2 percent a year.
                        </figcaption>
                    </figure>
                </div>
            </div>
        </section>
    );
}
