'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import PAMark from '@/components/site/PAMark';
import styles from './ui.module.css';

export interface NavItem {
    id: string;
    label: string;
}

/**
 * The home page's header, carrying this essay's chapters instead of the home page's.
 * The PA mark goes home; the last item switches between the essay and the brief.
 */
export function EssayHeader({ items, brief, onToggle }: { items: NavItem[]; brief: boolean; onToggle: () => void }) {
    const [current, setCurrent] = useState<string | null>(null);
    const [open, setOpen] = useState(false);
    const headerRef = useRef<HTMLElement>(null);
    const buttonRef = useRef<HTMLButtonElement>(null);
    const navRef = useRef<HTMLElement>(null);

    const close = useCallback((refocus: boolean) => {
        setOpen(false);
        if (refocus) buttonRef.current?.focus();
    }, []);

    useEffect(() => {
        if (!open) return;
        navRef.current?.querySelector('a')?.focus();
        const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close(true);
        const onPointer = (e: PointerEvent) => {
            if (!headerRef.current?.contains(e.target as Node)) close(false);
        };
        document.addEventListener('keydown', onKey);
        document.addEventListener('pointerdown', onPointer);
        return () => {
            document.removeEventListener('keydown', onKey);
            document.removeEventListener('pointerdown', onPointer);
        };
    }, [open, close]);

    // Underline the chapter being read
    useEffect(() => {
        const sections = items.map((n) => document.getElementById(n.id)).filter(Boolean) as HTMLElement[];
        const io = new IntersectionObserver(
            (entries) => {
                const hit = entries.filter((e) => e.isIntersecting).sort((x, y) => x.boundingClientRect.top - y.boundingClientRect.top)[0];
                if (hit) setCurrent(hit.target.id);
            },
            { rootMargin: '-30% 0px -60% 0px' },
        );
        sections.forEach((el) => io.observe(el));
        return () => io.disconnect();
    }, [items]);

    return (
        <header className="site-header" ref={headerRef}>
            <div className="site-shell">
                <a href="/" className="site-header__mark" aria-label="Pamimo Akinjide, home page">
                    <PAMark variant="small" />
                </a>
                <button
                    ref={buttonRef}
                    type="button"
                    className="menu-toggle"
                    aria-expanded={open}
                    aria-controls="tm-nav"
                    onClick={() => setOpen((o) => !o)}
                >
                    <span className="menu-toggle__label">{open ? 'Close' : 'Chapters'}</span>
                    <svg className="menu-toggle__icon" viewBox="0 0 24 24" aria-hidden="true">
                        <path className="menu-toggle__line menu-toggle__line--top" d="M3.5 6.5 C9 5.8 15 6.4 20.5 6" />
                        <path className="menu-toggle__line menu-toggle__line--mid" d="M3 12.2 C9 11.6 15 12.5 21 11.9" />
                        <path className="menu-toggle__line menu-toggle__line--bot" d="M3.5 17.8 C9 17.3 15 18.1 20.5 17.6" />
                    </svg>
                </button>
                <nav id="tm-nav" ref={navRef} className="site-nav" aria-label="Chapters" data-open={open ? '' : undefined}>
                    <ul>
                        {items.map((item) => (
                            <li key={item.id}>
                                <a
                                    href={`#${item.id}`}
                                    aria-current={current === item.id ? 'location' : undefined}
                                    onClick={() => setOpen(false)}
                                >
                                    {item.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>
                <button type="button" className="site-header__mode" onClick={() => { setOpen(false); onToggle(); }} aria-pressed={brief}>
                    {brief ? 'Full essay' : 'The brief'}
                </button>
            </div>
        </header>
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
