'use client';

import TwoMillionMoreApp from '@/components/apps/two-million-more/TwoMillionMoreApp';
import ClockPalette from '@/components/site/ClockPalette';
import Thread from '@/components/apps/two-million-more/ui/Thread';

// The home page's design language (clock palette, type, header), then this essay's own pieces
import '../../site.css';
import '@/components/apps/two-million-more/theme.css';

export default function TwoMillionMorePage() {
    return (
        <div className="site tm-theme" id="top">
            <ClockPalette />
            <TwoMillionMoreApp />
            <Thread />
        </div>
    );
}
