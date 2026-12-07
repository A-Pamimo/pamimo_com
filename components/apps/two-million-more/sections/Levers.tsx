'use client';

import { useState } from 'react';
import s from '../tm.module.css';
import p from './levers.module.css';
import GroupBars from '../charts/GroupBars';
import {
    ACTUAL, ARRIVALS_LABELS, ArrivalsKey, CAPITAL_LABELS, CapitalKey, DATA, GROUPS, GroupKey, HOUSING_LABELS, HousingKey,
    lever, money, signedPct,
} from '../data';

const EVEN = 1000; // within $1,000 either way counts as breaking even

function list(names: string[]): string {
    if (names.length <= 1) return names.join('');
    return `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`;
}

/** One plain sentence describing who gains, who breaks even and who loses. */
function readout(vals: Record<GroupKey, number>): string {
    const name = (k: GroupKey) => GROUPS.find((g) => g.key === k)!.short.toLowerCase();
    const up = GROUPS.filter((g) => vals[g.key] >= EVEN).map((g) => name(g.key));
    const even = GROUPS.filter((g) => Math.abs(vals[g.key]) < EVEN).map((g) => name(g.key));
    const down = GROUPS.filter((g) => vals[g.key] <= -EVEN).map((g) => name(g.key));
    if (up.length === GROUPS.length) return 'All four groups come out ahead.';
    if (down.length === GROUPS.length) return 'All four groups come out behind.';
    const parts: string[] = [];
    if (up.length) parts.push(`${list(up)} ${up.length === 1 ? 'comes' : 'come'} out ahead`);
    if (even.length) parts.push(`${list(even)} roughly ${even.length === 1 ? 'breaks' : 'break'} even`);
    if (down.length) parts.push(`${list(down)} ${down.length === 1 ? 'comes' : 'come'} out behind`);
    const sentence = parts.length > 1 ? `${parts.slice(0, -1).join(', ')}, while ${parts[parts.length - 1]}` : parts[0];
    return sentence.charAt(0).toUpperCase() + sentence.slice(1) + '.';
}

function Control<T extends string>({ label, value, labels, onChange }: { label: string; value: T; labels: Record<T, string>; onChange: (v: T) => void }) {
    return (
        <div>
            <div className={s.controlLabel}>{label}</div>
            <div className={s.seg} role="group" aria-label={label}>
                {(Object.keys(labels) as T[]).map((k) => (
                    <button key={k} type="button" className={s.segBtn} aria-pressed={value === k} onClick={() => onChange(k)}>
                        {labels[k]}
                    </button>
                ))}
            </div>
        </div>
    );
}

export function Levers() {
    const [h, setH] = useState<HousingKey>('none');
    const [c, setC] = useState<CapitalKey>('as_was');
    const [a, setA] = useState<ArrivalsKey>('as_was');
    const row = lever(h, c, a);
    const moved = h !== 'none' || c !== 'as_was' || a !== 'as_was';
    const bars = GROUPS.map((g) => ({ key: g.key, label: g.label, value: row[g.key], ghost: moved ? ACTUAL[g.key] : undefined }));

    return (
        <section id="tm-levers" className={`${s.section} chapter`} aria-labelledby="tm-levers-h">
            <span hidden data-shape="helm" />
            <span hidden data-finding data-value="4 of 4" data-caption="groups ahead, all levers" />
            <div className={s.inner}>
                <div className={s.header}>
                    <h2 id="tm-levers-h" className={s.title}>What could have changed it</h2>
                    <div className={s.prose}>
                        <p>
                            If the number of people did not decide the outcome, something else did. The model points to three things that
                            governments can influence, and each of them changes the result a great deal. Set them below and watch the
                            groups move.
                        </p>
                    </div>
                </div>

                <figure className={s.figure}>
                    <div className={s.controls}>
                        <Control label="Housing" value={h} labels={HOUSING_LABELS} onChange={setH} />
                        <Control label="Business investment" value={c} labels={CAPITAL_LABELS} onChange={setC} />
                        <Control label="Arrivals" value={a} labels={ARRIVALS_LABELS} onChange={setA} />
                    </div>
                    <div className={s.figTitle}>Chart 4. Lifetime change per person, by group</div>
                    <div className={s.figSub} style={{ marginBottom: '1.25rem' }}>
                        2017 dollars, compared with the slower-growth path.{moved ? ' Dashed outlines show what actually happened.' : ''}
                    </div>
                    <GroupBars bars={bars} limit={20000} ghostLabel="What actually happened" />
                    <div className={p.mini}>
                        <div><span className={p.miniNum}>{signedPct(row.rent_2024)}</span><span className={p.miniLab}>real rent in 2024</span></div>
                        <div><span className={p.miniNum}>{signedPct(row.gdp_pc_2024)}</span><span className={p.miniLab}>income per person in 2024</span></div>
                        <div><span className={p.miniNum}>{signedPct(row.gdp_pc_2040)}</span><span className={p.miniLab}>income per person in 2040</span></div>
                    </div>
                    <p className={s.readout} aria-live="polite"><strong>{readout(row)}</strong></p>
                    <figcaption className={s.figNote}>
                        &ldquo;Keeps pace with workers&rdquo; means business investment grows fast enough that each worker has as much
                        equipment as before. &ldquo;As permanent residents&rdquo; brings the same number of people each year, but the
                        arrivals above the slower path&rsquo;s temporary inflow come as permanent residents, who have more education on
                        average and stay.
                    </figcaption>
                </figure>

                <div className={s.prose} style={{ marginTop: '2.5rem' }}>
                    <p>
                        Housing is the lever the others depend on. With homes built in time, renters and younger Canadians come out ahead
                        of the slower path, and most of the homeowners&rsquo; gain disappears. That second result deserves attention,
                        because it shows how much of the owners&rsquo; windfall came from scarcity rather than from anything they did.
                    </p>
                    <p>
                        Business investment matters for wages. If firms add equipment as fast as they add workers, the short dip in income
                        per person goes away, and immigrants who arrived before 2015 stop losing ground to the newcomers they compete with
                        most directly.
                    </p>
                    <p>
                        The third lever is who comes, and on what terms. Bringing the same people in as permanent residents raises income
                        per person over the long run, because permanent residents have more education on average and stay to use it. On
                        its own, though, it makes the housing problem worse, since people who stay also need somewhere to live. With all
                        three levers pulled together, every group comes out ahead.
                    </p>
                    <p>
                        The realistic version is more sobering. Even at the building pace of Canada&rsquo;s most responsive cities, renters
                        and younger Canadians only roughly break even with all three levers pulled. The large gains require housing to
                        respond faster than anywhere in Canada has managed so far, which is a measure of how much the country has to
                        change.
                    </p>
                </div>
            </div>
        </section>
    );
}

const BAND: [number, number] = [0.02, 0.05];

export function Productivity() {
    const rows = DATA.productivity;
    const [i, setI] = useState(0);
    const r = rows[i];
    const g = r.gamma;
    const maxG = rows[rows.length - 1].gamma;
    const pctLabel = (x: number) => `${(x * 10).toFixed(2)}%`;
    const bars = GROUPS.map((k) => ({ key: k.key, label: k.label, value: r[k.key], ghost: i > 0 ? ACTUAL[k.key] : undefined }));
    const young = r['born 1996-2040'];
    const inBand = g >= BAND[0] && g <= BAND[1];
    const note =
        g === 0
            ? 'At zero, this is the model’s main result. Move the slider to add productivity gains from a bigger economy.'
            : young >= 0
                ? `At ${pctLabel(g)}, younger Canadians break even or better${g > BAND[1] ? ', but that is above anything research supports' : ''}. Renters are still ${money(r['renters in 2015']).slice(1)} behind.`
                : `At ${pctLabel(g)}${inBand ? ', inside the research range' : ''}, younger Canadians are still ${money(young).slice(1)} behind and renters ${money(r['renters in 2015']).slice(1)} behind.`;

    return (
        <section id="tm-productivity" className={`${s.section} chapter`} aria-labelledby="tm-prod-h">
            <span hidden data-shape="lantern" />
            <span hidden data-finding data-value="0.5%" data-caption="for the young to break even" />
            <div className={s.inner}>
                <div className={s.header}>
                    <h2 id="tm-prod-h" className={s.title}>Could productivity have made up the difference?</h2>
                    <div className={s.prose}>
                        <p>
                            The strongest case for the surge is about productivity, and it deserves a fair hearing. Bigger economies tend to make workers more productive,
                            because people learn from each other and firms find better matches for the jobs they need filled. Research puts
                            the effect at 0.2 to 0.5 percent more productivity for every 10 percent more workers (Combes, Duranton and
                            Gobillon, 2008). The model&rsquo;s main run sets it to zero, so the slider lets you put it back.
                        </p>
                    </div>
                </div>

                <figure className={s.figure}>
                    <div className={p.sliderHead}>
                        <label htmlFor="tm-gamma" className={s.controlLabel}>Productivity gain for every 10 percent more workers</label>
                        <span className={p.sliderVal}>{pctLabel(g)}</span>
                    </div>
                    <div className={p.sliderWrap}>
                        <div
                            className={p.bandMark}
                            style={{ left: `${(BAND[0] / maxG) * 100}%`, width: `${((BAND[1] - BAND[0]) / maxG) * 100}%` }}
                            aria-hidden="true"
                        >
                            <span>Research range</span>
                        </div>
                        <input
                            id="tm-gamma"
                            type="range"
                            min={0}
                            max={rows.length - 1}
                            step={1}
                            value={i}
                            onChange={(e) => setI(Number(e.target.value))}
                            className={p.slider}
                            aria-valuetext={pctLabel(g)}
                        />
                        <div className={p.ends}><span>0%</span><span>{pctLabel(maxG)}</span></div>
                    </div>
                    <GroupBars bars={bars} limit={15000} ghostLabel="Main result" />
                    <p className={s.readout} aria-live="polite">{note}</p>
                    <figcaption className={s.figNote}>
                        2017 dollars, actual path. The gain is tied to the number of workers. Dashed outlines show the main result with no
                        productivity gain.
                    </figcaption>
                </figure>

                <div className={s.prose} style={{ marginTop: '2.5rem' }}>
                    <p>
                        Younger Canadians break even at about 0.5 percent, the top of the research range. People who rented in 2015 would
                        need five to six times more than that, far beyond anything research supports. So the optimistic case is real but
                        limited. Productivity gains can soften the result for the young, but they cannot do the job that housing should
                        have done.
                    </p>
                </div>
            </div>
        </section>
    );
}
