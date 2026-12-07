'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Ribbon, { type Box, type Geometry } from '@/components/site/Ribbon';
import { money } from '../data';

/**
 * The home page's line, carried into the essay as the thread of its argument.
 * It leaves from a ring at the byline, runs down the margins with the reader,
 * and passes through a dot at each chapter's key finding. Once the reader has
 * used the calculator, their own result joins the line as a dot of its own and
 * changes as they pull the levers. It ends at a ring like the one it began at.
 * The paper at the tip takes each chapter's shape (data-shape on the section).
 */

export interface ReaderResult {
    shown: boolean;
    newcomer: boolean;
    dollars: number;
    alt: number | null;
}

const READER_EVENT = 'tm-reader';
let lastReader: ReaderResult | null = null;

/** Called by the calculator whenever the reader's result changes */
export function announceReader(r: ReaderResult) {
    lastReader = r;
    window.dispatchEvent(new CustomEvent<ReaderResult>(READER_EVENT, { detail: r }));
}

type Listener = (length: number) => void;

export default function Thread() {
    const listeners = useRef(new Set<Listener>());
    const last = useRef(0);
    const onTip = useCallback((len: number) => {
        last.current = len;
        listeners.current.forEach((f) => f(len));
    }, []);
    const overlay = useCallback((g: Geometry) => <Dots geo={g} listeners={listeners.current} last={last} />, []);
    return (
        <Ribbon
            startSelector="[data-thread-start]"
            edgeSelector="[data-thread-edge]"
            extraInk="figure, blockquote, details, [data-ink]"
            overlay={overlay}
            onTip={onTip}
        />
    );
}

type Kind = 'finding' | 'end' | 'reader';

interface Spot {
    key: string;
    kind: Kind;
    x: number;
    y: number;
    len: number;
    side: 'left' | 'right' | null;
}

const LABEL_H = 34;
const GAP = 12;

/** Rough width of a two-line label, from its longer line */
const labelWidth = (value: string, caption: string) => Math.max(value.length * 9.2, caption.length * 6.4) + 6;

/**
 * Finds a point on the drawn line, inside a chapter's height, that sits in a
 * margin with room for its label on one side. Falls back to a bare dot.
 */
function place(g: Geometry, top: number, bottom: number, w: number, labels: boolean): { i: number; side: Spot['side'] } | null {
    const clear = (b: Box, pad: number) =>
        b.x >= 8 &&
        b.x + b.w <= g.width - 8 &&
        !g.ink.some((k) => k.x < b.x + b.w + pad && k.x + k.w > b.x - pad && k.y < b.y + b.h + pad && k.y + k.h > b.y - pad);
    const inRange: number[] = [];
    for (let i = 0; i < g.pts.length; i++) {
        const p = g.pts[i];
        if (p.y < top || p.y > bottom) continue;
        if (p.x < g.col.right + 8 && p.x > g.col.left - 8) continue;
        inRange.push(i);
    }
    if (labels) {
        // Labels read best in the open right margin, so look there first; a label to
        // the left of its dot must also keep well clear of the reading column
        for (const i of inRange) {
            const p = g.pts[i];
            if (p.x > g.col.right && clear({ x: p.x + GAP, y: p.y - LABEL_H / 2, w, h: LABEL_H }, 8)) return { i, side: 'right' };
        }
        for (const i of inRange) {
            const p = g.pts[i];
            const box = { x: p.x - GAP - w, y: p.y - LABEL_H / 2, w, h: LABEL_H };
            if (p.x > g.col.right && box.x > g.col.right + 24 && clear(box, 8)) return { i, side: 'left' };
        }
    }
    for (const i of inRange) {
        const p = g.pts[i];
        if (clear({ x: p.x - 8, y: p.y - 8, w: 16, h: 16 }, 4)) return { i, side: null };
    }
    return null;
}

function Dots({ geo, listeners, last }: { geo: Geometry; listeners: Set<Listener>; last: React.MutableRefObject<number> }) {
    const [reader, setReader] = useState<ReaderResult | null>(lastReader);
    const refs = useRef(new Map<string, SVGGElement>());
    const labels = typeof window !== 'undefined' && window.matchMedia('(min-width: 64rem)').matches;

    useEffect(() => {
        const on = (e: Event) => setReader((e as CustomEvent<ReaderResult>).detail);
        window.addEventListener(READER_EVENT, on);
        return () => window.removeEventListener(READER_EVENT, on);
    }, []);

    // The findings, read from markers in each chapter, placed on the line
    const spots = useMemo(() => {
        const site = document.querySelector('.tm-theme');
        if (!site) return [] as (Spot & { value: string; caption: string })[];
        const top0 = site.getBoundingClientRect().top;
        const out: (Spot & { value: string; caption: string })[] = [];
        document.querySelectorAll<HTMLElement>('[data-finding]').forEach((el, n) => {
            const section = el.closest('section');
            if (!section) return;
            const r = section.getBoundingClientRect();
            const top = r.top - top0;
            const bottom = r.bottom - top0;
            const value = el.dataset.value ?? '';
            const caption = el.dataset.caption ?? '';
            const kind = (el.dataset.kind as Kind) ?? 'finding';
            const w = kind === 'reader' ? 190 : labelWidth(value, caption);
            const at = place(geo, top - 10, Math.min(bottom, top + 760), w, labels);
            if (!at) return;
            const p = geo.pts[at.i];
            out.push({ key: `${kind}-${n}`, kind, x: p.x, y: p.y, len: geo.cum[at.i], side: at.side, value, caption });
        });
        return out;
    }, [geo, labels]);

    // Show each dot once the line has reached it
    useEffect(() => {
        const show = (len: number) => {
            spots.forEach((s) => {
                const el = refs.current.get(s.key);
                if (el) el.dataset.on = len >= s.len - 2 ? '1' : '';
            });
        };
        show(last.current);
        listeners.add(show);
        return () => {
            listeners.delete(show);
        };
    }, [spots, listeners, last, reader]);

    const start = geo.pts[0];

    return (
        <g className="tm-thread">
            {start && <circle className="tm-ring" cx={start.x} cy={start.y} r={5} />}
            {spots.map((s) => {
                if (s.kind === 'reader' && (!reader || !reader.shown)) return null;
                let value = s.value;
                let caption = s.caption;
                let tone = '';
                if (s.kind === 'reader' && reader) {
                    if (reader.newcomer) {
                        value = 'You';
                        caption = 'not counted by the model';
                    } else {
                        value = `You: ${money(reader.dollars)}`;
                        caption = reader.alt === null ? 'over your lifetime' : `${money(reader.alt)} with your choices`;
                        tone = (reader.alt ?? reader.dollars) >= 0 ? 'gain' : 'loss';
                    }
                }
                const tx = s.side === 'left' ? -GAP : GAP;
                const anchor = s.side === 'left' ? 'end' : 'start';
                return (
                    <g
                        key={s.key}
                        ref={(el) => {
                            if (el) refs.current.set(s.key, el);
                            else refs.current.delete(s.key);
                        }}
                        className="tm-dot"
                        data-kind={s.kind}
                        data-tone={tone}
                        transform={`translate(${s.x.toFixed(1)} ${s.y.toFixed(1)})`}
                    >
                        {s.kind === 'end' ? <circle className="tm-ring" r={5} /> : <circle className="tm-pip" r={s.kind === 'reader' ? 6.5 : 4.5} />}
                        {s.side && (
                            <text className="tm-label" x={tx} y={-3} textAnchor={anchor}>
                                <tspan className="tm-label__value">{value}</tspan>
                                <tspan className="tm-label__caption" x={tx} dy="1.25em">
                                    {caption}
                                </tspan>
                            </text>
                        )}
                    </g>
                );
            })}
        </g>
    );
}
