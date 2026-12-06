'use client';

import TwoMillionMoreApp from '@/components/apps/two-million-more/TwoMillionMoreApp';
import Navbar from '@/components/layout/Navbar';

// Scoped theme for this essay only
import '@/components/apps/two-million-more/theme.css';

export default function TwoMillionMorePage() {
    return (
        <div className="tm-theme min-h-screen">
            <div className="h-20" />
            <Navbar variant="blog" showRegion={false} />
            <TwoMillionMoreApp />
        </div>
    );
}
