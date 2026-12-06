import { Metadata } from 'next';

const description =
    'Canada added about two million more people from 2016 to 2026 than its old pace of growth implies. An interactive model of who gained, who paid, and what would have changed it.';

export const metadata: Metadata = {
    title: 'Two Million More | Pamimo Akinjide',
    description,
    alternates: {
        canonical: 'https://pamimoakinjide.com/blog/two-million-more',
    },
    openGraph: {
        title: 'Two Million More',
        description,
        type: 'article',
        images: [
            {
                url: 'https://pamimoakinjide.com/images/two-million-more-og.png',
                width: 1200,
                height: 630,
                alt: "Canada's population compared with its 1995 to 2015 pace, 1995 to 2026",
            },
        ],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Two Million More',
        description,
        images: ['https://pamimoakinjide.com/images/two-million-more-og.png'],
    },
};

export default function TwoMillionMoreLayout({ children }: { children: React.ReactNode }) {
    return children;
}
