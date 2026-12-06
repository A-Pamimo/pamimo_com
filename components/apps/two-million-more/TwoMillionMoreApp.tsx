'use client';

import { useState } from 'react';
import { ModeToggle, ProgressBar } from './ui/Chrome';
import { ExecutiveBrief, Guess, Hero } from './sections/Opening';
import { Rents, Surge, Winners } from './sections/Story';
import Ledger from './sections/Ledger';
import { Levers, Productivity } from './sections/Levers';
import { Appendix, LeftOut, Trust } from './sections/Closing';

export default function TwoMillionMoreApp() {
    const [brief, setBrief] = useState(false);
    const toggle = () => {
        setBrief(!brief);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <main>
            <ProgressBar />
            <div className="fixed z-40 bottom-4 left-4 md:bottom-auto md:left-auto md:top-24 md:right-6">
                <ModeToggle brief={brief} onToggle={toggle} />
            </div>

            <Hero brief={brief} />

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
        </main>
    );
}
