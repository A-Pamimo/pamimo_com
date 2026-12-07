'use client';

import { useState } from 'react';
import { EssayHeader, NavItem } from './ui/Chrome';
import { ExecutiveBrief, Guess, Hero } from './sections/Opening';
import { Rents, Surge, Winners } from './sections/Story';
import Ledger from './sections/Ledger';
import { Levers, Productivity } from './sections/Levers';
import { Appendix, LeftOut, Trust } from './sections/Closing';

const FULL: NavItem[] = [
    { id: 'tm-surge', label: 'The surge' },
    { id: 'tm-rents', label: 'Rents' },
    { id: 'tm-winners', label: 'Who gained' },
    { id: 'tm-ledger', label: 'Your ledger' },
    { id: 'tm-levers', label: 'Levers' },
    { id: 'tm-productivity', label: 'Productivity' },
    { id: 'tm-leftout', label: 'Left out' },
    { id: 'tm-trust', label: 'Confidence' },
    { id: 'tm-sources', label: 'Sources' },
];

const BRIEF: NavItem[] = [
    { id: 'tm-findings', label: 'Five findings' },
    { id: 'tm-winners', label: 'Who gained' },
    { id: 'tm-levers', label: 'Levers' },
    { id: 'tm-leftout', label: 'Left out' },
    { id: 'tm-sources', label: 'Sources' },
];

export default function TwoMillionMoreApp() {
    const [brief, setBrief] = useState(false);
    const toggle = () => {
        setBrief(!brief);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <>
            <EssayHeader items={brief ? BRIEF : FULL} brief={brief} onToggle={toggle} />

            <main className="site-shell" id="main-content">
                <article className="site-column">
                    <Hero brief={brief} onBrief={toggle} />

                    {brief ? (
                        <>
                            <ExecutiveBrief />
                            <Winners />
                            <Levers />
                            <LeftOut />
                        </>
                    ) : (
                        <>
                            <Guess />
                            <Surge />
                            <Rents />
                            <Winners />
                            <Ledger />
                            <Levers />
                            <Productivity />
                            <LeftOut />
                            <Trust />
                        </>
                    )}

                    <Appendix />
                </article>
            </main>

            <footer className="site-footer">
                <div className="site-shell">
                    <p>
                        © 2026 Pamimo Akinjide, Toronto. <a href="/">Back to the home page</a> or <a href="/blog">read more writing</a>.
                    </p>
                </div>
            </footer>
        </>
    );
}
