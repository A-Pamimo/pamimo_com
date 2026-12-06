'use client';

import { useState } from 'react';
import s from '../tm.module.css';
import o from './opening.module.css';
import { ACTUAL, DATA, GROUPS, GroupKey, money } from '../data';

const H = DATA.headline;

function jump(id: string) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export function Hero({ brief }: { brief: boolean }) {
    const [tldr, setTldr] = useState(false);
    return (
        <header className={o.hero}>
            <div className={o.heroInner}>
                <div className={s.eyebrow}>{brief ? 'The brief · 3 minute read' : 'Population economics · Interactive essay'}</div>
                <h1 className={o.title}>
                    Two Million More
                    <span className={o.titleAccent}>
                        {brief ? 'The short version of who paid for Canada’s population surge' : 'Who paid for Canada’s population surge, and what would have changed it'}
                    </span>
                </h1>
                <p className={o.byline}>Pamimo Akinjide · Toronto · December 2026</p>

                {!brief && (
                    <div className={o.tldr}>
                        <button type="button" className={o.tldrBtn} onClick={() => setTldr(!tldr)} aria-expanded={tldr}>
                            <span>The short answer</span>
                            <span className={o.tldrSign}>{tldr ? '[−]' : '[+]'}</span>
                        </button>
                        {tldr && (
                            <p className={o.tldrBody}>
                                Rents rose about {Math.round(H.rent_2024)} percent above where they would otherwise have been, and that one
                                change sorted the country into winners and losers. People who owned a home in 2015 gained, while renters and
                                younger Canadians lost. The number of people who came did not fix that outcome. Had homes been built in time
                                to meet them, nearly everyone would have come out ahead.
                            </p>
                        )}
                    </div>
                )}

                <p className={o.lede}>
                    Between 2016 and 2026, Canada added about {H.gap_2026_millions.toFixed(1)} million more people than its old pace of
                    growth would have produced. Most of them came as temporary residents: international students, temporary foreign
                    workers and asylum claimants. I built a model of the Canadian economy to work out who came out ahead from that
                    growth, and who ended up paying for it.
                </p>

                <div className={s.stats}>
                    <button type="button" className={`${s.stat} ${o.statBtn}`} onClick={() => jump('tm-surge')}>
                        <span className={s.statNumber}>{H.gap_2026_millions.toFixed(1)}M</span>
                        <span className={s.statLabel}>more people in 2026 than the 1995 to 2015 pace would have produced</span>
                        <span className={o.statArrow} aria-hidden="true">See the surge &darr;</span>
                    </button>
                    <button type="button" className={`${s.stat} ${o.statBtn}`} onClick={() => jump('tm-rents')}>
                        <span className={`${s.statNumber} ${s.loss}`}>+{H.rent_2024.toFixed(1)}%</span>
                        <span className={s.statLabel}>higher real rents in 2024 than on the slower-growth path</span>
                        <span className={o.statArrow} aria-hidden="true">See the rents &darr;</span>
                    </button>
                    <button type="button" className={`${s.stat} ${o.statBtn}`} onClick={() => jump('tm-ledger')}>
                        <span className={`${s.statNumber} ${s.loss}`}>{money(ACTUAL['renters in 2015'])}</span>
                        <span className={s.statLabel}>lifetime change for a typical person who rented in 2015</span>
                        <span className={o.statArrow} aria-hidden="true">Work out yours &darr;</span>
                    </button>
                </div>
            </div>
        </header>
    );
}

type Answer = 'ahead' | 'behind';

const WHY: Record<GroupKey, string> = {
    'owners in 2015': 'What they owned became scarcer, so it rose in value.',
    'renters in 2015': 'They paid the higher rents without owning anything that rose with them.',
    'earlier immigrants': 'They end up only slightly ahead, since they compete most directly with newcomers for work.',
    'born 1996-2040': 'They set up on their own into higher rents, and lower taxes cover only part of it.',
};

export function Guess() {
    const [answers, setAnswers] = useState<Partial<Record<GroupKey, Answer>>>({});
    const [shown, setShown] = useState(false);
    const done = GROUPS.every((g) => answers[g.key]);
    const right = GROUPS.filter((g) => answers[g.key] === (ACTUAL[g.key] >= 0 ? 'ahead' : 'behind')).length;

    return (
        <section className={s.section} aria-labelledby="tm-guess">
            <div className={s.inner}>
                <div className={s.header}>
                    <div className={s.eyebrow}>Before you read on</div>
                    <h2 id="tm-guess" className={s.title}>Make a guess</h2>
                    <div className={s.prose}>
                        <p>
                            The model sorts people who already lived in Canada into four groups. For each one, guess whether the surge
                            left them better or worse off over the rest of their lives, then check your answers against the model.
                        </p>
                    </div>
                </div>

                <div className={o.guessGrid}>
                    {GROUPS.map((g) => {
                        const v = ACTUAL[g.key];
                        const truth: Answer = v >= 0 ? 'ahead' : 'behind';
                        const mine = answers[g.key];
                        return (
                            <div key={g.key} className={o.guessCard} data-state={shown ? (mine === truth ? 'right' : 'wrong') : 'open'}>
                                <div className={o.guessName}>{g.short}</div>
                                <div className={o.guessDetail}>{g.detail}</div>
                                <div className={s.seg} role="group" aria-label={`Your guess for ${g.short}`}>
                                    {(['ahead', 'behind'] as Answer[]).map((a) => (
                                        <button
                                            key={a}
                                            type="button"
                                            className={s.segBtn}
                                            aria-pressed={mine === a}
                                            disabled={shown}
                                            onClick={() => setAnswers({ ...answers, [g.key]: a })}
                                        >
                                            {a === 'ahead' ? 'Came out ahead' : 'Came out behind'}
                                        </button>
                                    ))}
                                </div>
                                {shown && (
                                    <div className={o.guessReveal}>
                                        <span className={`${o.guessNumber} ${v >= 0 ? s.gain : s.loss}`}>{money(v)}</span>
                                        <span className={o.guessWhy}>{WHY[g.key]}</span>
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>

                <div className={o.guessFoot}>
                    {!shown ? (
                        <button type="button" className={s.bigBtn} disabled={!done} onClick={() => setShown(true)}>
                            {done ? 'Check my answers' : `Guess all four to check (${GROUPS.length - Object.keys(answers).length} left)`}
                        </button>
                    ) : (
                        <p className={o.score}>
                            You called {right} of the {GROUPS.length} groups. Figures are lifetime changes per person in 2017 dollars,
                            compared with a Canada that kept growing at its old pace.{' '}
                            <button type="button" className={s.ghostBtn} onClick={() => { setAnswers({}); setShown(false); }}>Try again</button>
                        </p>
                    )}
                </div>
            </div>
        </section>
    );
}

export function ExecutiveBrief() {
    const a = ACTUAL;
    return (
        <section className={s.section} aria-labelledby="tm-brief">
            <div className={s.inner}>
                <div className={s.header}>
                    <div className={s.eyebrow}>Five findings</div>
                    <h2 id="tm-brief" className={s.title}>The brief</h2>
                </div>
                <ol className={o.findings}>
                    <li>
                        <span className={o.findNum}>01</span>
                        <p>
                            Canada had about {DATA.headline.gap_2026_millions.toFixed(1)} million more people in 2026 than its 1995 to 2015
                            pace of growth implies. Most of the difference was temporary residents, while permanent immigration stayed close
                            to its earlier trend.
                        </p>
                    </li>
                    <li>
                        <span className={o.findNum}>02</span>
                        <p>
                            Real rents in 2024 were about {Math.round(a.rent_2024)} percent higher than they would have been on the slower
                            path. House prices rose far less, by about 4 percent, because buyers expected construction to catch up.
                        </p>
                    </li>
                    <li>
                        <span className={o.findNum}>03</span>
                        <p>
                            People who owned a home in 2015 gained about {money(a['owners in 2015']).slice(1)} each over their lifetimes.
                            Renters lost about {money(a['renters in 2015']).slice(1)}, and Canadians born from 1996 lost about{' '}
                            {money(a['born 1996-2040']).slice(1)}. Valued in 2015, people living here then gained about $
                            {a.total_2015_residents_bn} billion in total, while the younger generation lost about $
                            {Math.abs(a.total_young_bn)} billion.
                        </p>
                    </li>
                    <li>
                        <span className={o.findNum}>04</span>
                        <p>
                            The losses came from housing that did not keep up, not from the number of people. With homes built in time,
                            business investment keeping pace and the same arrivals coming as permanent residents, every group comes out
                            ahead. At the pace of Canada&rsquo;s most responsive cities, renters and younger Canadians only break even.
                        </p>
                    </li>
                    <li>
                        <span className={o.findNum}>05</span>
                        <p>
                            The slower path has costs the model cannot fully see, including staff shortages in long-term care, farm work and
                            food processing, college budgets built on international tuition, and the gains of newcomers themselves. The real
                            comparison is closer than the model shows, but the housing lesson holds.
                        </p>
                    </li>
                </ol>
            </div>
        </section>
    );
}
