'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import styles from './charts.module.css';

export interface Series {
    key: string;
    label: string;
    color: string;
    dash?: string;
    width?: number;
    dim?: boolean;
}

interface Props {
    rows: Record<string, number>[];
    x: string;
    series: Series[];
    yFormat: (v: number) => string;
    tipFormat?: (v: number) => string;
    yDomain?: [number, number];
    yTicks?: number[];
    xTicks?: number[];
    height?: number;
    zeroLine?: boolean;
    shadeBetween?: [string, string];
    annotate?: { x: number; label: string };
    ariaLabel: string;
}

/** Width of an element, kept current as the window resizes. */
export function useWidth<T extends HTMLElement>(fallback = 640) {
    const ref = useRef<T>(null);
    const [w, setW] = useState(fallback);
    useEffect(() => {
        if (!ref.current) return;
        const ro = new ResizeObserver((entries) => setW(entries[0].contentRect.width));
        ro.observe(ref.current);
        return () => ro.disconnect();
    }, []);
    return [ref, w] as const;
}

export default function LineChart({
    rows, x, series, yFormat, tipFormat, yDomain, yTicks, xTicks, height = 320,
    zeroLine = false, shadeBetween, annotate, ariaLabel,
}: Props) {
    const [wrapRef, width] = useWidth<HTMLDivElement>();
    const [hover, setHover] = useState<number | null>(null);
    const narrow = width < 520;
    const m = { top: 16, right: narrow ? 14 : 24, bottom: 34, left: narrow ? 40 : 52 };
    const iw = Math.max(10, width - m.left - m.right);
    const ih = height - m.top - m.bottom;

    const xs = rows.map((r) => r[x]);
    const x0 = Math.min(...xs);
    const x1 = Math.max(...xs);
    const [y0, y1] = useMemo<[number, number]>(() => {
        if (yDomain) return yDomain;
        const vals = rows.flatMap((r) => series.map((s) => r[s.key]));
        return [Math.min(...vals), Math.max(...vals)];
    }, [rows, series, yDomain]);

    const sx = (v: number) => m.left + ((v - x0) / (x1 - x0)) * iw;
    const sy = (v: number) => m.top + (1 - (v - y0) / (y1 - y0)) * ih;
    const path = (key: string) =>
        rows.map((r, i) => `${i ? 'L' : 'M'}${sx(r[x]).toFixed(1)},${sy(r[key]).toFixed(1)}`).join('');

    const ticksX = (xTicks ?? xs.filter((v) => v % 5 === 0)).filter((v, i, a) => !narrow || i % 2 === 0 || i === a.length - 1);
    const ticksY = yTicks ?? [y0, (y0 + y1) / 2, y1];

    const onMove = (e: React.PointerEvent<SVGRectElement>) => {
        const rect = (e.currentTarget as SVGRectElement).getBoundingClientRect();
        const px = e.clientX - rect.left;
        const v = x0 + (px / rect.width) * (x1 - x0);
        let best = 0;
        rows.forEach((r, i) => {
            if (Math.abs(r[x] - v) < Math.abs(rows[best][x] - v)) best = i;
        });
        setHover(best);
    };

    const hr = hover !== null ? rows[hover] : null;
    const tipLeft = hr ? sx(hr[x]) : 0;
    const tipOnLeft = tipLeft > width * 0.6;

    let band = '';
    if (shadeBetween) {
        const [a, b] = shadeBetween;
        band = rows.map((r, i) => `${i ? 'L' : 'M'}${sx(r[x])},${sy(r[a])}`).join('')
            + rows.slice().reverse().map((r) => `L${sx(r[x])},${sy(r[b])}`).join('') + 'Z';
    }

    return (
        <div ref={wrapRef} className={styles.wrap}>
            <svg width={width} height={height} role="img" aria-label={ariaLabel} className={styles.svg}>
                {ticksY.map((t) => (
                    <g key={`y${t}`}>
                        <line x1={m.left} x2={m.left + iw} y1={sy(t)} y2={sy(t)} className={styles.grid} />
                        <text x={m.left - 8} y={sy(t)} dy="0.32em" textAnchor="end" className={styles.tick}>{yFormat(t)}</text>
                    </g>
                ))}
                {ticksX.map((t) => (
                    <text key={`x${t}`} x={sx(t)} y={m.top + ih + 22} textAnchor="middle" className={styles.tick}>{t}</text>
                ))}
                {zeroLine && y0 < 0 && y1 > 0 && (
                    <line x1={m.left} x2={m.left + iw} y1={sy(0)} y2={sy(0)} className={styles.zero} />
                )}
                {band && <path d={band} className={styles.band} />}
                {annotate && (
                    <g>
                        <line x1={sx(annotate.x)} x2={sx(annotate.x)} y1={m.top} y2={m.top + ih} className={styles.marker} />
                        <text x={sx(annotate.x) - 6} y={m.top + 12} textAnchor="end" className={styles.annot}>{annotate.label}</text>
                    </g>
                )}
                {series.map((s) => (
                    <path
                        key={s.key}
                        d={path(s.key)}
                        fill="none"
                        style={{ stroke: s.color }}
                        strokeWidth={s.width ?? 2.25}
                        strokeDasharray={s.dash}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        opacity={s.dim ? 0.28 : 1}
                        className={styles.line}
                    />
                ))}
                {hr && (
                    <g pointerEvents="none">
                        <line x1={sx(hr[x])} x2={sx(hr[x])} y1={m.top} y2={m.top + ih} className={styles.cross} />
                        {series.filter((s) => !s.dim).map((s) => (
                            <circle key={s.key} cx={sx(hr[x])} cy={sy(hr[s.key])} r={4.5} style={{ fill: s.color }} className={styles.dot} />
                        ))}
                    </g>
                )}
                <rect
                    x={m.left} y={m.top} width={iw} height={ih} fill="transparent"
                    onPointerMove={onMove} onPointerDown={onMove} onPointerLeave={() => setHover(null)}
                    style={{ touchAction: 'pan-y' }}
                />
            </svg>
            {hr && (
                <div
                    className={styles.tip}
                    style={{ left: tipOnLeft ? undefined : tipLeft + 12, right: tipOnLeft ? width - tipLeft + 12 : undefined, top: m.top }}
                >
                    <div className={styles.tipHead}>{hr[x]}</div>
                    {series.filter((s) => !s.dim).map((s) => (
                        <div key={s.key} className={styles.tipRow}>
                            <span className={styles.swatch} style={{ background: s.color }} />
                            <span className={styles.tipLabel}>{s.label}</span>
                            <span className={styles.tipVal}>{(tipFormat ?? yFormat)(hr[s.key])}</span>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export function Legend({ series }: { series: Series[] }) {
    return (
        <div className={styles.legend}>
            {series.map((s) => (
                <span key={s.key} className={styles.legendItem} style={{ opacity: s.dim ? 0.45 : 1 }}>
                    <svg width="26" height="10" aria-hidden="true">
                        <line x1="1" x2="25" y1="5" y2="5" style={{ stroke: s.color }} strokeWidth="2.5" strokeDasharray={s.dash} strokeLinecap="round" />
                    </svg>
                    {s.label}
                </span>
            ))}
        </div>
    );
}
