import type { Metadata } from 'next';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import LocalizedToolView from '@/components/LocalizedToolView';
import { buildLocalizedMetadata } from '@/lib/seo/metadata';

export async function generateMetadata(): Promise<Metadata> {
  return buildLocalizedMetadata({
    pageId: 'video-viewer',
    path: '/tiktok-video-viewer',
    titleKey: 'page.videoViewer.title',
    descriptionKey: 'page.videoViewer.subtitle',
    fallbackTitle: 'TikTok Video Viewer: Watch Videos Without an Account or App',
    fallbackDescription:
      'Paste any public TikTok video link or username to watch videos online in your browser with no account, no app install, and no login.',
  });
}

export default function VideoViewerPage() {
  const features = [
    {
      titleKey: 'page.videoViewer.f1Title',
      descKey: 'page.videoViewer.f1Desc',
      iconName: 'play',
      iconBgClass: 'bg-[var(--pastel-blue)]',
      iconTextClass: 'text-[var(--accent-cyan-text)]',
      iconBorderClass: 'border-[var(--pastel-blue-border)]',
    },
    {
      titleKey: 'page.videoViewer.f2Title',
      descKey: 'page.videoViewer.f2Desc',
      iconName: 'shieldCheck',
      iconBgClass: 'bg-[var(--pastel-pink)]',
      iconTextClass: 'text-[var(--accent-primary-text)]',
      iconBorderClass: 'border-[var(--pastel-pink-border)]',
    },
    {
      titleKey: 'page.videoViewer.f3Title',
      descKey: 'page.videoViewer.f3Desc',
      iconName: 'download',
      iconBgClass: 'bg-[var(--accent-dark)]',
      iconTextClass: 'text-[var(--accent-contrast)]',
    },
  ] as const;

  const faqs = [
    { qKey: 'page.videoViewer.q1', aKey: 'page.videoViewer.a1' },
    { qKey: 'page.videoViewer.q2', aKey: 'page.videoViewer.a2' },
    { qKey: 'page.videoViewer.q3', aKey: 'page.videoViewer.a3' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[var(--surface-canvas)] text-[var(--ink-primary)]">
      <Navbar />
      <LocalizedToolView toolKey="videoViewer" features={features} faqs={faqs} />
      <Footer />
    </div>
  );
}