import type { Metadata } from 'next';
import Link from 'next/link';
import { profile } from '@/data/profile';
import { Motion } from '@/components/Motion';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://adityapandeydev.vercel.app'),
  title: `${profile.name} · ${profile.role}`,
  description: profile.intro,
  openGraph: {
    title: `${profile.name} · ${profile.role}`,
    description: profile.intro,
    images: ['/projects/campusfleet/thumb.jpg'],
  },
  icons: { icon: '/avatar.jpg', apple: '/avatar.jpg' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <header className="site-header">
          <div className="wrap header-row">
            <Link href="/" className="brand">{profile.name}</Link>
            <nav aria-label="Main">
              <Link href="/#work">Work</Link>
              <Link href="/#journey">Journey</Link>
              <Link href="/#dsa">DSA</Link>
              <Link href="/#about">About</Link>
              <a href={profile.resume} target="_blank" rel="noopener" className="btn btn-small">Resume (PDF)</a>
            </nav>
          </div>
        </header>
        <Motion />
        <main id="main">{children}</main>
        <footer className="site-footer">
          <div className="wrap footer-row">
            <span>© {new Date().getFullYear()} {profile.name}</span>
            <span>
              <a href={`mailto:${profile.email}`}>{profile.email}</a> · <a href={profile.links.github}>GitHub</a> ·{' '}
              <a href={profile.links.linkedin}>LinkedIn</a> · <a href={profile.links.leetcode}>LeetCode</a>
            </span>
          </div>
        </footer>
      </body>
    </html>
  );
}
