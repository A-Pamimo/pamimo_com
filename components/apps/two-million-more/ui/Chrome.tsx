'use client';

import { useEffect, useState } from 'react';
import styles from './ui.module.css';

/** Thin reading-progress bar along the top of the window. */
export function ProgressBar() {
    const [p, setP] = useState(0);
    useEffect(() => {
        const onScroll = () => {
            const el = document.documentElement;
            const max = el.scrollHeight - el.clientHeight;
            setP(max > 0 ? el.scrollTop / max : 0);
        };
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);
    return (
        <div className={styles.progress} aria-hidden="true">
            <div className={styles.progressBar} style={{ transform: `scaleX(${p})` }} />
        </div>
    );
}

/** Switch between the full essay and the short brief. */
export function ModeToggle({ brief, onToggle }: { brief: boolean; onToggle: () => void }) {
    return (
        <button type="button" onClick={onToggle} className={styles.mode} aria-pressed={brief}>
            <span className={styles.modeDot} data-on={brief} />
            {brief ? 'Read the full essay' : 'Short version: the brief'}
        </button>
    );
}

/** Pop-up explaining how the personal figure is calculated. */
export function MethodologyModal({ open, onClose }: { open: boolean; onClose: () => void }) {
    useEffect(() => {
        if (!open) return;
        const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
        window.addEventListener('keydown', onKey);
        document.body.style.overflow = 'hidden';
        return () => {
            window.removeEventListener('keydown', onKey);
            document.body.style.overflow = '';
        };
    }, [open, onClose]);
    if (!open) return null;
    return (
        <div className={styles.overlay} onClick={onClose} role="presentation">
            <div className={styles.modal} role="dialog" aria-modal="true" aria-labelledby="tm-method-title" onClick={(e) => e.stopPropagation()}>
                <button type="button" className={styles.close} onClick={onClose} aria-label="Close">×</button>
                <h2 id="tm-method-title" className={styles.modalTitle}>How your number is calculated</h2>

                <h3 className={styles.modalHead}>Two versions of Canada</h3>
                <p>
                    The model runs the Canadian economy twice from 2015. The first run has the people who actually arrived.
                    The second holds population growth to its 1995 to 2015 pace, with permanent immigration close to where it
                    actually was. Your number is the difference between the two runs for someone like you.
                </p>

                <h3 className={styles.modalHead}>What counts</h3>
                <p>
                    Everything a person earns, receives and owns over the rest of their life: wages, government transfers, the
                    taxes they pay, the rent they pay, and the value of any home they own. Future years are discounted at 2 percent
                    a year. The figure is the one-time payment, in 2017 dollars, that would leave you as well off on the slower path
                    as you were on the actual one.
                </p>

                <h3 className={styles.modalHead}>When it is measured</h3>
                <p>
                    For people living here in 2015, the figure covers 2015 onward. For Canadians born from 1996, it is measured at
                    age 20, when they set up on their own. Percentages are shares of everything that person will earn and own from
                    that point.
                </p>

                <h3 className={styles.modalHead}>Who you are, to the model</h3>
                <p>
                    The model groups people by birth year, by whether they owned or rented in 2015, by whether they were born in
                    Canada and by whether they have a university degree. It does not know your city, your income or your rent, so
                    read the number as the result for a typical person in your group, not a forecast of your own life.
                </p>

                <h3 className={styles.modalHead}>What it leaves out</h3>
                <p>
                    One housing market for the whole country, no interest rates or unemployment, and no count of what newcomers
                    themselves gained. The section on what the slower path leaves out covers the rest.
                </p>
            </div>
        </div>
    );
}
