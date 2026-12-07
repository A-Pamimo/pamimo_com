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
        <section id="tm-surge" className={`${s.section} chapter`} aria-labelledby="tm-surge-h">
            <span hidden data-shape="boat" />
            <span hidden data-finding data-value={`${DATA.headline.gap_2026_millions.toFixed(1)} million`} data-caption="more people by 2026" />
            <div className={s.inner}>
                <div className={s.header}>
                    <h2 id="tm-surge-h" className={s.title}>The surge</h2>
                </div>
                <div className={s.prose}>
                    <p>
                        For twenty years before 2015, Canada&rsquo;s population grew by about 1 percent a year, at a pace set mostly by
                        permanent immigration that governments plan years in advance. After 2015 that pace broke. The number of temporary
                        residents, which no annual target governed until 2025, more than tripled, from about 830,000 in 2015 to nearly 3
                        million at its peak in late 2024. In 2023 alone the population grew 3.2 percent, the fastest rate since 1957.
                    </p>
                    <p>
                        By July 2026 the country had about {gap.toFixed(1)} million more people than its old pace would have produced.
                        Permanent immigration, the part governments announce targets for each autumn, stayed close to its earlier trend.
                        This was a surge in temporary residents, and that distinction matters later, because people who expect to leave
                        and people who expect to stay affect the economy in different ways.
                    </p>
                </div>
                <figure className={s.figure} style={{ marginTop: '2.5rem' }}>
                    <div className={s.figHead}>
                        <div>
                            <div className={s.figTitle}>Chart 1. Canada&rsquo;s population and its 1995 to 2015 pace</div>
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
                        Whether that growth left Canadians better or worse off has no single answer, because it depends on who you are. So
                        I ran the model twice from 2015. The first run has the people who actually arrived, and the second keeps growth at
                        its earlier pace, with permanent immigration close to where it really was. The difference between the two runs is
                        the effect of the surge, traced separately for every age group, for owners and renters, and for people with and
                        without a university degree.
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
        <section id="tm-rents" className={`${s.section} chapter`} aria-labelledby="tm-rents-h">
            <span hidden data-shape="house" />
            <span hidden data-finding data-value={`+${DATA.headline.rent_2024.toFixed(1)}%`} data-caption="real rent in 2024" />
            <div className={s.inner}>
                <div className={s.header}>
                    <h2 id="tm-rents-h" className={s.title}>Rents</h2>
                </div>
                <div className={s.prose}>
                    <p>
                        The clearest difference between the two runs shows up in rent. More people competing for roughly the same number of
                        homes pushed real rents in 2024 {`about ${Math.round(peak.actual)} percent above where they would otherwise have been.`}{' '}
                        House prices rose far less, by about 4 percent, and the distance between those two numbers is the hinge of
                        everything that follows.
                    </p>
                    <p>
                        The reason is that a house price is a bet on the future. Buyers expected construction to catch up eventually, so
                        prices rose only modestly. A rent, by contrast, is a payment for this year, and renters cannot wait for the
                        building industry to catch up. The cost of the surge therefore arrived first, and fell hardest, on the people who
                        rent.
                    </p>
                    <p>
                        None of this was fixed by the number of people. Chart 2 adds two paths in which exactly the same people arrive,
                        but homes are built for them, one at the pace of Canada&rsquo;s most responsive cities and one that keeps up.
                    </p>
                </div>
                <figure className={s.figure} style={{ marginTop: '2.5rem' }}>
                    <div className={s.figHead}>
                        <div>
                            <div className={s.figTitle}>Chart 2. Real rent compared with the slower-growth path</div>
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
                        Even with homes built in time, rents rise about {`${Math.round(peak.in_time)} percent`} at the 2024 peak, because the
                        inflow in 2023 and 2024 was larger than any building industry could absorb in a single year. After that peak,
                        though, rents settle back close to where they would have been. The squeeze that renters felt was mostly a matter of
                        construction, not a law of population.
                    </p>
                </div>
                <blockquote className={s.pull}>
                    <p>The cost of the surge arrived first, and fell hardest, on the people who rent.</p>
                </blockquote>
            </div>
        </section>
    );
}

export function Winners() {
    const bars = GROUPS.map((g) => ({ key: g.key, label: g.label, value: ACTUAL[g.key] }));
    return (
        <section id="tm-winners" className={`${s.section} chapter`} aria-labelledby="tm-winners-h">
            <span hidden data-shape="scale" />
            <span hidden data-finding data-value={money(ACTUAL['renters in 2015'])} data-caption="for each 2015 renter" />
            <div className={s.inner}>
                <div className={s.header}>
                    <h2 id="tm-winners-h" className={s.title}>Who paid</h2>
                </div>
                <div className={s.twoCol}>
                    <div className={s.prose}>
                        <p>
                            Once rents rise faster than house prices, the most important fact about any household is whether it owned a
                            home in 2015. Someone who did comes out about {money(ACTUAL['owners in 2015']).slice(1)} ahead over their
                            lifetime, because what they own became more valuable. Someone who rented comes out about{' '}
                            {money(ACTUAL['renters in 2015']).slice(1)} behind, having paid the higher rents without owning anything that
                            rose with them.
                        </p>
                        <p>
                            Canadians born from 1996 onward lose about {money(ACTUAL['born 1996-2040']).slice(1)} each. They reach
                            adulthood facing higher rents, and the lower taxes that a larger workforce brings make up only part of the
                            difference. Immigrants who were already here in 2015 roughly break even, mainly because they compete most
                            directly with newcomers for work.
                        </p>
                        <p>
                            Added up and valued in 2015, people living here at the time gain about ${ACTUAL.total_2015_residents_bn}{' '}
                            billion, and Canadians born from 1996 to 2040 lose about ${Math.abs(ACTUAL.total_young_bn)} billion. That is a
                            large transfer from renters and the young to people who already owned. No government chose it and no budget
                            recorded it, which is one reason it rarely features in the argument about immigration numbers.
                        </p>
                        <blockquote className={s.pull}>
                            <p>No government chose this transfer, and no budget recorded it.</p>
                        </blockquote>
                    </div>
                    <figure className={s.figure}>
                        <div className={s.figTitle}>Chart 3. Lifetime change per person, as it happened</div>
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
