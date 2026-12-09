import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import LocalizedToolView from '@/components/LocalizedToolView';
import { buildLocalizedMetadata } from '@/lib/seo/metadata';

export async function generateMetadata(): Promise<Metadata> {
  return buildLocalizedMetadata({
    pageId: 'username-search',
    path: '/tiktok-username-search',
    titleKey: 'page.usernameSearch.title',
    descriptionKey: 'page.usernameSearch.subtitle',
    fallbackTitle: 'TikTok Username Search: Find Public Profiles & Info',
    fallbackDescription:
      'Look up any public TikTok handle without an account. View bio, verified badge, follower stats, public status, and recent uploads.',
  });
}

export default function UsernameSearchPage() {
  const features = [
    {
      titleKey: 'page.usernameSearch.f1Title',
      descKey: 'page.usernameSearch.f1Desc',
      iconName: 'search',
      iconBgClass: 'bg-[var(--pastel-blue)]',
      iconTextClass: 'text-[var(--accent-cyan-text)]',
      iconBorderClass: 'border-[var(--pastel-blue-border)]',
    },
    {
      titleKey: 'page.usernameSearch.f2Title',
      descKey: 'page.usernameSearch.f2Desc',
      iconName: 'userCheck',
      iconBgClass: 'bg-[var(--pastel-pink)]',
      iconTextClass: 'text-[var(--accent-primary-text)]',
      iconBorderClass: 'border-[var(--pastel-pink-border)]',
    },
    {
      titleKey: 'page.usernameSearch.f3Title',
      descKey: 'page.usernameSearch.f3Desc',
      iconName: 'shieldCheck',
      iconBgClass: 'bg-[var(--accent-dark)]',
      iconTextClass: 'text-[var(--accent-contrast)]',
    },
  ] as const;

  const faqs = [
    { qKey: 'page.usernameSearch.q1', aKey: 'page.usernameSearch.a1' },
    { qKey: 'page.usernameSearch.q2', aKey: 'page.usernameSearch.a2' },
    { qKey: 'page.usernameSearch.q3', aKey: 'page.usernameSearch.a3' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[var(--surface-canvas)] text-[var(--ink-primary)]">
      <Navbar />
      <LocalizedToolView toolKey="usernameSearch" features={features} faqs={faqs} />
      <Footer />
    </div>
  );
}