'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import CustomCursor from '../../components/ui/CustomCursor';
import ScrollToTop from '../../components/ui/ScrollToTop';

// Posts written in the home page's design language skip the old chrome.
const HOME_STYLE_POSTS = ['/blog/two-million-more'];

// The rest of the blog keeps the original site chrome (custom cursor and scroll-to-top),
// which the redesigned home page no longer uses.
export default function BlogLayout({ children }: { children: React.ReactNode }) {
  const path = (usePathname() || '').replace(/\/$/, '').replace(/\.html$/, '');
  if (HOME_STYLE_POSTS.includes(path)) return <>{children}</>;
  return (
    <>
      <CustomCursor />
      <ScrollToTop />
      {children}
    </>
  );
}
