'use client';

import { useEffect, useRef, useState } from 'react';
import s from '../tm.module.css';
import l from './ledger.module.css';
import { MethodologyModal } from '../ui/Chrome';
import { announceReader } from '../ui/Thread';
import {
    ACTUAL, ARRIVALS_LABELS, ArrivalsKey, CAPITAL_LABELS, CapitalKey, GroupKey, HOUSING_LABELS, HousingKey,
    money, personal,
} from '../data';

type Where = 'owned' | 'rented' | 'canada' | 'later';
type YesNo = 'yes' | 'no';

const MIN = 1930;
const MAX = 2010;

function Choice({ on, onClick, title, sub }: { on: boolean; onClick: () => void; title: string; sub?: string }) {
    return (
        <button type="button" className={s.choice} aria-pressed={on} onClick={onClick}>
            {title}
            {sub && <span className={s.choiceSub}>{sub}</span>}
        </button>
    );
}

export default function Ledger() {
    const [year, setYear] = useState(1995);
    const [yearText, setYearText] = useState('1995');
    const resultRef = useRef<HTMLDivElement>(null);
    const [where, setWhere] = useState<Where | null>(null);
    const [born, setBorn] = useState<YesNo | null>(null);
    const [degree, setDegree] = useState<YesNo | null>(null);
    const [shown, setShown] = useState(false);
    const [method, setMethod] = useState(false);
    const [h, setH] = useState<HousingKey>('none');
    const [c, setC] = useState<CapitalKey>('as_was');
    const [a, setA] = useState<ArrivalsKey>('as_was');

    const adultIn2015 = year <= 1995;
    const newcomer = where === 'later';
    const needsBorn = adultIn2015 && !newcomer;
    const ready = where !== null && (newcomer || ((!needsBorn || born !== null) && degree !== null));

    const status = !adultIn2015 ? 'young' : where === 'owned' ? 'owner' : 'renter';
    const origin = !adultIn2015 || born === 'yes' ? 'cb' : 'im';
    const key = `${status}|${origin}|${degree === 'yes' ? 'u' : 'n'}`;
    const group: GroupKey = status === 'owner' ? 'owners in 2015' : status === 'renter' ? 'renters in 2015' : 'born 1996-2040';

    const base = ready && !newcomer ? personal(key, year) : null;
    const alt = ready && !newcomer ? personal(key, year, h, c, a) : null;
    const leversMoved = h !== 'none' || c !== 'as_was' || a !== 'as_was';

    // Put the reader's own result on the thread that runs down the margin
    const baseDollars = base?.dollars ?? 0;
    const altDollars = leversMoved && alt ? alt.dollars : null;
    useEffect(() => {
        announceReader({ shown: shown && (newcomer || base !== null), newcomer, dollars: baseDollars, alt: altDollars });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [shown, newcomer, baseDollars, altDollars]);

    const reset = () => {
        setWhere(null); setBorn(null); setDegree(null); setShown(false);
        setH('none'); setC('as_was'); setA('as_was');
    };

    const setYearSafe = (v: number) => {
        const y = Math.max(MIN, Math.min(MAX, Math.round(v)));
        if ((y <= 1995) !== adultIn2015) { setWhere(null); setBorn(null); }
        setYear(y);
        setYearText(String(y));
        setShown(false);
    };

    const show = () => {
        setShown(true);
        if (window.innerWidth < 860) {
            setTimeout(() => resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50);
        }
    };

    const why: Record<string, string> = {
        owner: 'You owned the thing that became scarce. Higher rents pushed up the value of your home, and that more than covered the rest.',
        renter: 'You paid the higher rents without owning anything that rose with them. Lower taxes made up only part of that.',
        young: 'You set up on your own into higher rents than you would otherwise have faced. Lower taxes cover part of the gap, but not all of it.',
    };

    return (
        <section id="tm-ledger" className={`${s.section} chapter`} aria-labelledby="tm-ledger-h">
            <span hidden data-shape="envelope" />
            <span hidden data-finding data-kind="reader" />
            <div className={s.inner}>
                <div className={s.header}>
                    <h2 id="tm-ledger-h" className={s.title}>Where you land</h2>
                    <div className={s.prose}>
                        <p>
                            Averages are useful for an argument, but most readers care about their own case, and the averages hide a great
                            deal of it. Answer four questions and the model will give you its result for someone like you. You can then change
                            what governments did and watch your own number move.
                        </p>
                    </div>
                </div>

                <div className={l.calc}>
                    <div className={l.steps}>
                        {/* Step 1 */}
                        <div className={l.step}>
                            <div className={l.stepNum}>1</div>
                            <div className={l.stepBody}>
                                <label htmlFor="tm-year" className={l.stepTitle}>What year were you born?</label>
                                <div className={l.yearRow}>
                                    <button type="button" className={l.nudge} onClick={() => setYearSafe(year - 1)} aria-label="One year earlier">&minus;</button>
                                    <input
                                        id="tm-year"
                                        type="number"
                                        inputMode="numeric"
                                        min={MIN}
                                        max={MAX}
                                        value={yearText}
                                        onChange={(e) => {
                                            const t = e.target.value.slice(0, 4);
                                            setYearText(t);
                                            if (t.length === 4 && Number(t) >= MIN && Number(t) <= MAX) setYearSafe(Number(t));
                                        }}
                                        onBlur={() => setYearSafe(Number(yearText) || year)}
                                        className={l.yearInput}
                                    />
                                    <button type="button" className={l.nudge} onClick={() => setYearSafe(year + 1)} aria-label="One year later">+</button>
                                </div>
                                <input
                                    type="range"
                                    min={MIN}
                                    max={MAX}
                                    value={year}
                                    onChange={(e) => setYearSafe(Number(e.target.value))}
                                    className={l.range}
                                    aria-label="Birth year"
                                />
                                <div className={l.rangeEnds}><span>{MIN}</span><span>{MAX}</span></div>
                            </div>
                        </div>

                        {/* Step 2 */}
                        <div className={l.step}>
                            <div className={l.stepNum}>2</div>
                            <div className={l.stepBody}>
                                <div className={l.stepTitle}>{adultIn2015 ? 'Where were you living in 2015?' : 'Where did you grow up?'}</div>
                                <div className={s.choices}>
                                    {adultIn2015 ? (
                                        <>
                                            <Choice on={where === 'owned'} onClick={() => { setWhere('owned'); setShown(false); }} title="In Canada, in a home I owned" />
                                            <Choice on={where === 'rented'} onClick={() => { setWhere('rented'); setShown(false); }} title="In Canada, renting or living with family" />
                                            <Choice on={where === 'later'} onClick={() => { setWhere('later'); setShown(false); }} title="I came to Canada after 2015" />
                                        </>
                                    ) : (
                                        <>
                                            <Choice on={where === 'canada'} onClick={() => { setWhere('canada'); setShown(false); }} title="In Canada" sub="Including if your family moved here before 2016" />
                                            <Choice on={where === 'later'} onClick={() => { setWhere('later'); setShown(false); }} title="I came to Canada after 2015" />
                                        </>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Step 3 */}
                        {needsBorn && (
                            <div className={l.step}>
                                <div className={l.stepNum}>3</div>
                                <div className={l.stepBody}>
                                    <div className={l.stepTitle}>Were you born in Canada?</div>
                                    <div className={`${s.choices} ${l.pair}`}>
                                        <Choice on={born === 'yes'} onClick={() => { setBorn('yes'); setShown(false); }} title="Yes" />
                                        <Choice on={born === 'no'} onClick={() => { setBorn('no'); setShown(false); }} title="No, I immigrated before 2016" />
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Step 4 */}
                        {!newcomer && (
                            <div className={l.step}>
                                <div className={l.stepNum}>{needsBorn ? 4 : 3}</div>
                                <div className={l.stepBody}>
                                    <div className={l.stepTitle}>Do you have a university degree, or expect to finish one?</div>
                                    <div className={`${s.choices} ${l.pair}`}>
                                        <Choice on={degree === 'yes'} onClick={() => { setDegree('yes'); setShown(false); }} title="Yes" />
                                        <Choice on={degree === 'no'} onClick={() => { setDegree('no'); setShown(false); }} title="No" />
                                    </div>
                                </div>
                            </div>
                        )}

                        <div className={l.go}>
                            <button type="button" className={s.bigBtn} disabled={!ready} onClick={show}>
                                {ready ? 'Show my ledger' : 'Answer the questions above'}
                            </button>
                            <p className={l.privacy}>Your answers stay in your browser. Nothing is stored or sent anywhere.</p>
                        </div>
                    </div>

                    <div className={l.result} aria-live="polite" ref={resultRef}>
                        {!shown && (
                            <div className={l.placeholder}>
                                <div className={l.phNum}>$&nbsp;?</div>
                                <p>Your lifetime result will appear here.</p>
                            </div>
                        )}

                        {shown && newcomer && (
                            <div className={l.card}>
                                <div className={l.cardLabel}>Your ledger</div>
                                <div className={l.cardHead}>You are not in these numbers</div>
                                <p>
                                    The model measures what the surge did to people who already lived in Canada, or who grew up here. People
                                    who came during the surge are the surge, and the model does not count what they gained by coming or what
                                    they gave up to get here.
                                </p>
                                <p>
                                    That is a real gap, and the section on what the slower path leaves out says more about it. I came to Canada
                                    in 2022, so I am not in these numbers either.
                                </p>
                                <button type="button" className={s.ghostBtn} onClick={reset}>Answer for someone else</button>
                            </div>
                        )}

                        {shown && !newcomer && base && alt && (
                            <div className={l.card}>
                                <div className={l.cardLabel}>Your ledger · lifetime change in 2017 dollars</div>
                                <div className={`${l.big} ${base.dollars >= 0 ? s.gain : s.loss}`}>{money(base.dollars)}</div>
                                <p className={l.sub}>
                                    That is {Math.abs(base.percent).toFixed(1)} percent of everything you will earn and own{' '}
                                    {status === 'young' ? 'from age 20' : 'from 2015 onward'}, {base.dollars >= 0 ? 'gained' : 'lost'} compared
                                    with a Canada that kept growing at its old pace. The average for your group is {money(ACTUAL[group])}.
                                </p>
                                <p>{why[status]}</p>

                                <div className={l.levers}>
                                    <div className={l.leversHead}>Now change what governments did</div>
                                    <LeverRow label="Housing" value={h} labels={HOUSING_LABELS} onChange={(v) => setH(v as HousingKey)} />
                                    <LeverRow label="Business investment" value={c} labels={CAPITAL_LABELS} onChange={(v) => setC(v as CapitalKey)} />
                                    <LeverRow label="Arrivals" value={a} labels={ARRIVALS_LABELS} onChange={(v) => setA(v as ArrivalsKey)} />
                                    <div className={l.altLine}>
                                        {leversMoved ? (
                                            <>
                                                With those choices, your result would be{' '}
                                                <strong className={alt.dollars >= 0 ? s.gain : s.loss}>{money(alt.dollars)}</strong>
                                                {', '}
                                                {alt.dollars - base.dollars >= 0 ? 'better' : 'worse'} by {money(Math.abs(alt.dollars - base.dollars)).replace('+', '')}.
                                            </>
                                        ) : (
                                            <>Pick a different option above to see your result change.</>
                                        )}
                                    </div>
                                </div>

                                <div className={l.cardFoot}>
                                    <button type="button" className={s.ghostBtn} onClick={() => setMethod(true)}>How is this calculated?</button>
                                    <button type="button" className={s.ghostBtn} onClick={reset}>Start over</button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
            <MethodologyModal open={method} onClose={() => setMethod(false)} />
        </section>
    );
}

function LeverRow<T extends string>({ label, value, labels, onChange }: { label: string; value: T; labels: Record<T, string>; onChange: (v: T) => void }) {
    return (
        <div className={l.leverRow}>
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
