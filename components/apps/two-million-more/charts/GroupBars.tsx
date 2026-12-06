'use client';

import styles from './charts.module.css';
import { money } from '../data';

export interface Bar {
    key: string;
    label: string;
    value: number;
    note?: string;
    ghost?: number;
}

interface Props {
    bars: Bar[];
    limit: number;
    format?: (v: number) => string;
    ghostLabel?: string;
}

/** Horizontal bars that grow left for losses and right for gains, with the value printed beside each. */
export default function GroupBars({ bars, limit, format = money, ghostLabel }: Props) {
    const pct = (v: number) => (Math.min(Math.abs(v), limit) / limit) * 50;
    return (
        <div className={styles.bars} role="list">
            {bars.map((b) => {
                const gain = b.value >= 0;
                return (
                    <div key={b.key} className={styles.barRow} role="listitem">
                        <div className={styles.barLabel}>
                            {b.label}
                            {b.note && <span className={styles.barNote}>{b.note}</span>}
                        </div>
                        <div className={styles.barTrack}>
                            <span className={styles.barAxis} />
                            {b.ghost !== undefined && (
                                <span
                                    className={styles.barGhost}
                                    title={ghostLabel}
                                    style={{
                                        left: b.ghost >= 0 ? '50%' : `${50 - pct(b.ghost)}%`,
                                        width: `${pct(b.ghost)}%`,
                                    }}
                                />
                            )}
                            <span
                                className={`${styles.barFill} ${gain ? styles.barGain : styles.barLoss}`}
                                style={{
                                    left: gain ? '50%' : `${50 - pct(b.value)}%`,
                                    width: `${pct(b.value)}%`,
                                }}
                            />
                        </div>
                        <div className={`${styles.barValue} ${gain ? styles.valGain : styles.valLoss}`}>{format(b.value)}</div>
                    </div>
                );
            })}
            <div className={styles.barScale} aria-hidden="true">
                <span>Behind</span>
                <span>Ahead</span>
            </div>
        </div>
    );
}
