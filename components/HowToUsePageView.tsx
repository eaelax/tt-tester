'use client';

import Link from 'next/link';
import {
  Search,
  Eye,
  Play,
  Download,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  HelpCircle,
} from 'lucide-react';
import Breadcrumbs from '@/components/Breadcrumbs';
import HowToUseSteps from '@/components/HowToUseSteps';
import { useI18n } from '@/lib/i18n/context';
import type { LanguageCode } from '@/lib/i18n/types';

const CANONICAL_BASE_URL = (
  process.env.NEXT_PUBLIC_APP_URL || 'https://tikprofilesviewer.com'
).replace(/\/+$/, '');

interface HowToLinkStrings {
  relatedHeading: string;
  profileViewsLabel: string;
  profileViewsDesc: string;
  troubleshootingLabel: string;
  troubleshootingDesc: string;
}

const HOWTO_EXTRA_LABELS: Record<LanguageCode, HowToLinkStrings> = {
  en: {
    relatedHeading: 'More Tools, Guides & Creator Discovery',
    profileViewsLabel: 'Can Someone See Profile Views?',
    profileViewsDesc: 'Profile View History rules and Story viewer visibility',
    troubleshootingLabel: 'Profile Not Loading Fixes',
    troubleshootingDesc: 'Troubleshoot private accounts, changed handles, and stalls',
  },
  ar: {
    relatedHeading: 'أدوات وأدلة إضافية وتصفح المبدعين',
    profileViewsLabel: 'هل تظهر مشاهدة الحساب؟',
    profileViewsDesc: 'قواعد سجل مشاهدات الملف والقصص في تيك توك',
    troubleshootingLabel: 'حل مشاكل تحميل الحساب',
    troubleshootingDesc: 'تشخيص الحسابات الخاصة وتغيير المعرف ومشاكل التشغيل',
  },
  fr: {
    relatedHeading: 'Autres Outils, Guides & Créateurs',
    profileViewsLabel: 'Vues de Profil Visibles ?',
    profileViewsDesc: 'Règles de l’historique de vues de profil et des Stories',
    troubleshootingLabel: 'Dépannage Profil Bloqué',
    troubleshootingDesc: 'Résoudre comptes privés, pseudos modifiés et blocages vidéo',
  },
  es: {
    relatedHeading: 'Más Herramientas, Guías y Creadores',
    profileViewsLabel: '¿Ven Quien Mira el Perfil?',
    profileViewsDesc: 'Reglas del historial de visitas de perfil e Historias',
    troubleshootingLabel: 'Soluciones de Carga TikTok',
    troubleshootingDesc: 'Diagnostica cuentas privadas, cambios de usuario y fallos',
  },
  de: {
    relatedHeading: 'Weitere Tools, Leitfäden & Creator',
    profileViewsLabel: 'Sieht man Profilaufrufe?',
    profileViewsDesc: 'Regeln zu Profilaufrufen und Story-Zuschauern',
    troubleshootingLabel: 'Fehlerbehebung beim Laden',
    troubleshootingDesc: 'Hilfe bei privaten Konten, geänderten Namen und Ladefehlern',
  },
  ru: {
    relatedHeading: 'Дополнительные инструменты и гиды',
    profileViewsLabel: 'Видны ли просмотры профиля?',
    profileViewsDesc: 'Правила истории просмотров профиля и сторис в TikTok',
    troubleshootingLabel: 'Не грузится профиль: решение',
    troubleshootingDesc: 'Разбор закрытых аккаунтов, смены ника и сбоев видео',
  },
  zh: {
    relatedHeading: '更多工具、指南与创作者目录',
    profileViewsLabel: '对方能看到主页访问吗？',
    profileViewsDesc: '了解主页浏览记录规则与快拍观众可见范围',
    troubleshootingLabel: '主页无法加载排查',
    troubleshootingDesc: '排查私密账号、更换用户名及视频播放卡顿问题',
  },
  pt: {
    relatedHeading: 'Mais Ferramentas, Guias e Criadores',
    profileViewsLabel: 'Veem Visitas ao Perfil?',
    profileViewsDesc: 'Regras de histórico de visualizações de perfil e Stories',
    troubleshootingLabel: 'Perfil Não Carrega: Soluções',
    troubleshootingDesc: 'Resolva contas privadas, troca de arroba e falhas de vídeo',
  },
  he: {
    relatedHeading: 'כלים נוספים, מדריכים ויוצרים',
    profileViewsLabel: 'האם רואים צפיות בפרופיל?',
    profileViewsDesc: 'כללי היסטוריית הצפיות בפרופיל ובסטוריז',
    troubleshootingLabel: 'פתרון תקלות טעינה',
    troubleshootingDesc: 'אבחון חשבונות פרטיים, שינוי כינוי ותקלות ניגון',
  },
  hi: {
    relatedHeading: 'अन्य टूल्स, गाइड और क्रिएटर्स',
    profileViewsLabel: 'क्या प्रोफाइल देखना दिखता है?',
    profileViewsDesc: 'प्रोफाइल व्यू हिस्ट्री और स्टोरी देखने के नियम',
    troubleshootingLabel: 'प्रोफाइल लोड न होने पर मदद',
    troubleshootingDesc: 'प्राइवेट अकाउंट, बदले हैंडल और वीडियो लोड समस्या का हल',
  },
};

export default function HowToUsePageView() {
  const { lang, t, localizeHref } = useI18n();
  const extra = HOWTO_EXTRA_LABELS[lang] || HOWTO_EXTRA_LABELS.en;
  const pageCanonicalUrl = `${CANONICAL_BASE_URL}${localizeHref('/how-to-use-tiktok-profile-viewer')}`;

  const howToSchema = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: t('page.howto.title'),
    description: t('page.howto.subtitle'),
    step: [
      {
        '@type': 'HowToStep',
        name: t('page.howto.s1Title'),
        text: t('page.howto.s1Desc'),
        url: `${pageCanonicalUrl}#step-1`,
      },
      {
        '@type': 'HowToStep',
        name: t('page.howto.s2Title'),
        text: t('page.howto.s2Desc'),
        url: `${pageCanonicalUrl}#step-2`,
      },
      {
        '@type': 'HowToStep',
        name: t('page.howto.s3Title'),
        text: t('page.howto.s3Desc'),
        url: `${pageCanonicalUrl}#step-3`,
      },
      {
        '@type': 'HowToStep',
        name: t('page.howto.s4Title'),
        text: t('page.howto.s4Desc'),
        url: `${pageCanonicalUrl}#step-4`,
      },
      {
        '@type': 'HowToStep',
        name: t('page.howto.s5Title'),
        text: t('page.howto.s5Desc'),
        url: `${pageCanonicalUrl}#step-5`,
      },
    ],
  };

  const relatedItems = [
    {
      href: '/tiktok-story-downloader',
      label: t('nav.tool.story.label'),
      description: t('nav.tool.story.desc'),
    },
    {
      href: '/tiktok-photo-downloader',
      label: t('nav.tool.photo.label'),
      description: t('nav.tool.photo.desc'),
    },
    {
      href: '/view-tiktok-without-account-guide',
      label: t('page.noAccountGuide.crumb'),
      description: t('page.noAccountGuide.subtitle'),
    },
    {
      href: '/can-someone-see-tiktok-profile-views',
      label: extra.profileViewsLabel,
      description: extra.profileViewsDesc,
    },
    {
      href: '/tiktok-profile-not-loading-troubleshooting',
      label: extra.troubleshootingLabel,
      description: extra.troubleshootingDesc,
    },
    {
      href: '/creators',
      label: t('nav.creators'),
      description: t('home.trendingSubtitle'),
    },
  ];

  return (
    <main id="main-content" className="flex-1 w-full flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
      />

      {/* Unified Gradient Header Band */}
      <section className="w-full hero-studio-backdrop border-b border-[var(--border-subtle)] -mt-16 pt-22 pb-8 sm:pt-26 sm:pb-10">
        <div className="max-w-[980px] mx-auto px-4 sm:px-6">
          <Breadcrumbs items={[{ label: t('page.howto.crumb') }]} />

          <div className="text-center max-w-2xl mx-auto mt-3">
            <h1 className="text-[length:var(--h1-size)] font-bold text-[var(--ink-primary)] tracking-tight leading-tight">
              {t('page.howto.title')}
            </h1>
            <p className="text-xs sm:text-sm text-[var(--ink-secondary)] mt-2.5 leading-relaxed">
              {t('page.howto.subtitle')}
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-[980px] w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {/* 3-Step Visual Mockup Cards */}
        <div className="mb-6">
          <HowToUseSteps />
        </div>

        {/* In-depth Steps Guide */}
        <div className="space-y-3.5 my-7">
          {/* Step 1 */}
          <div
            id="step-1"
            className="p-4 sm:p-5 rounded-xl bg-[var(--surface-elevated)] border border-[var(--border-subtle)] flex flex-col sm:flex-row gap-4 items-start"
          >
            <div className="w-10 h-10 rounded-lg bg-[var(--accent-dark)] text-[var(--accent-contrast)] font-bold text-sm flex items-center justify-center shrink-0">
              1
            </div>
            <div className="flex-1 space-y-2">
              <div className="flex items-center gap-2">
                <Search className="w-4 h-4 text-[var(--accent-primary-text)]" />
                <h2 className="text-sm sm:text-base font-bold text-[var(--ink-primary)]">
                  {t('page.howto.s1Title')}
                </h2>
              </div>
              <p className="text-xs sm:text-[13px] text-[var(--ink-secondary)] leading-relaxed">
                {t('page.howto.s1Desc')}
              </p>
              <Link
                href={localizeHref('/tiktok-username-search')}
                className="inline-flex items-center gap-1 text-xs font-bold text-[var(--accent-cyan-text)] hover:underline"
              >
                <span>{t('page.usernameSearch.crumb')}</span>
                <ChevronRight className="w-3.5 h-3.5 rtl:rotate-180" />
              </Link>
            </div>
          </div>

          {/* Step 2 */}
          <div
            id="step-2"
            className="p-4 sm:p-5 rounded-xl bg-[var(--surface-elevated)] border border-[var(--border-subtle)] flex flex-col sm:flex-row gap-4 items-start"
          >
            <div className="w-10 h-10 rounded-lg bg-[var(--accent-dark)] text-[var(--accent-contrast)] font-bold text-sm flex items-center justify-center shrink-0">
              2
            </div>
            <div className="flex-1 space-y-2">
              <div className="flex items-center gap-2">
                <Eye className="w-4 h-4 text-[var(--accent-cyan-text)]" />
                <h2 className="text-sm sm:text-base font-bold text-[var(--ink-primary)]">
                  {t('page.howto.s2Title')}
                </h2>
              </div>
              <p className="text-xs sm:text-[13px] text-[var(--ink-secondary)] leading-relaxed">
                {t('page.howto.s2Desc')}
              </p>
              <Link
                href={localizeHref('/tiktok-profile-viewer')}
                className="inline-flex items-center gap-1 text-xs font-bold text-[var(--accent-cyan-text)] hover:underline"
              >
                <span>{t('nav.tool.viewer.label')}</span>
                <ChevronRight className="w-3.5 h-3.5 rtl:rotate-180" />
              </Link>
            </div>
          </div>

          {/* Step 3 */}
          <div
            id="step-3"
            className="p-4 sm:p-5 rounded-xl bg-[var(--surface-elevated)] border border-[var(--border-subtle)] flex flex-col sm:flex-row gap-4 items-start"
          >
            <div className="w-10 h-10 rounded-lg bg-[var(--accent-dark)] text-[var(--accent-contrast)] font-bold text-sm flex items-center justify-center shrink-0">
              3
            </div>
            <div className="flex-1 space-y-2">
              <div className="flex items-center gap-2">
                <Play className="w-4 h-4 text-[var(--accent-primary-text)]" />
                <h2 className="text-sm sm:text-base font-bold text-[var(--ink-primary)]">
                  {t('page.howto.s3Title')}
                </h2>
              </div>
              <p className="text-xs sm:text-[13px] text-[var(--ink-secondary)] leading-relaxed">
                {t('page.howto.s3Desc')}
              </p>
              <Link
                href={localizeHref('/tiktok-video-viewer')}
                className="inline-flex items-center gap-1 text-xs font-bold text-[var(--accent-cyan-text)] hover:underline"
              >
                <span>{t('page.videoViewer.crumb')}</span>
                <ChevronRight className="w-3.5 h-3.5 rtl:rotate-180" />
              </Link>
            </div>
          </div>

          {/* Step 4 */}
          <div
            id="step-4"
            className="p-4 sm:p-5 rounded-xl bg-[var(--surface-elevated)] border border-[var(--border-subtle)] flex flex-col sm:flex-row gap-4 items-start"
          >
            <div className="w-10 h-10 rounded-lg bg-[var(--accent-dark)] text-[var(--accent-contrast)] font-bold text-sm flex items-center justify-center shrink-0">
              4
            </div>
            <div className="flex-1 space-y-1.5">
              <div className="flex items-center gap-2">
                <ChevronDown className="w-4 h-4 text-[var(--accent-cyan-text)]" />
                <h2 className="text-sm sm:text-base font-bold text-[var(--ink-primary)]">
                  {t('page.howto.s4Title')}
                </h2>
              </div>
              <p className="text-xs sm:text-[13px] text-[var(--ink-secondary)] leading-relaxed">
                {t('page.howto.s4Desc')}
              </p>
            </div>
          </div>

          {/* Step 5 */}
          <div
            id="step-5"
            className="p-4 sm:p-5 rounded-xl bg-[var(--surface-elevated)] border border-[var(--border-subtle)] flex flex-col sm:flex-row gap-4 items-start"
          >
            <div className="w-10 h-10 rounded-lg bg-[var(--accent-dark)] text-[var(--accent-contrast)] font-bold text-sm flex items-center justify-center shrink-0">
              5
            </div>
            <div className="flex-1 space-y-2">
              <div className="flex items-center gap-2">
                <Download className="w-4 h-4 text-[var(--accent-cyan-text)]" />
                <h2 className="text-sm sm:text-base font-bold text-[var(--ink-primary)]">
                  {t('page.howto.s5Title')}
                </h2>
              </div>
              <p className="text-xs sm:text-[13px] text-[var(--ink-secondary)] leading-relaxed">
                {t('page.howto.s5Desc')}
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-0.5">
                <Link
                  href={localizeHref('/tiktok-video-downloader')}
                  className="inline-flex items-center gap-1 text-xs font-bold text-[var(--accent-cyan-text)] hover:underline"
                >
                  <span>{t('nav.tool.video.label')}</span>
                  <ChevronRight className="w-3.5 h-3.5 rtl:rotate-180" />
                </Link>
                <Link
                  href={localizeHref('/tiktok-mp3-downloader')}
                  className="inline-flex items-center gap-1 text-xs font-bold text-[var(--accent-cyan-text)] hover:underline"
                >
                  <span>{t('nav.tool.mp3.label')}</span>
                  <ChevronRight className="w-3.5 h-3.5 rtl:rotate-180" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Helpful Tips Section */}
        <section className="bg-[var(--surface-elevated)] rounded-xl border border-[var(--border-subtle)] p-5 sm:p-6 my-6">
          <div className="flex items-center gap-2 mb-3.5">
            <HelpCircle className="w-4 h-4 text-[var(--accent-primary-text)]" />
            <h2 className="text-sm sm:text-base font-bold text-[var(--ink-primary)]">
              {t('page.howto.tipsTitle')}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-[var(--ink-secondary)]">
            <div className="p-3.5 rounded-lg bg-[var(--surface-canvas)] border border-[var(--border-subtle)] flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[var(--accent-cyan-text)] shrink-0 mt-0.5" />
              <span>
                <strong className="text-[var(--ink-primary)] me-1">
                  {t('page.howto.t1Label')}
                </strong>
                {t('page.howto.t1Desc')}
              </span>
            </div>
            <div className="p-3.5 rounded-lg bg-[var(--surface-canvas)] border border-[var(--border-subtle)] flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[var(--accent-cyan-text)] shrink-0 mt-0.5" />
              <span>
                <strong className="text-[var(--ink-primary)] me-1">
                  {t('page.howto.t2Label')}
                </strong>
                {t('page.howto.t2Desc')}
              </span>
            </div>
            <div className="p-3.5 rounded-lg bg-[var(--surface-canvas)] border border-[var(--border-subtle)] flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[var(--accent-cyan-text)] shrink-0 mt-0.5" />
              <span>
                <strong className="text-[var(--ink-primary)] me-1">
                  {t('page.howto.t3Label')}
                </strong>
                {t('page.howto.t3Desc')}
              </span>
            </div>
            <div className="p-3.5 rounded-lg bg-[var(--surface-canvas)] border border-[var(--border-subtle)] flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-[var(--accent-cyan-text)] shrink-0 mt-0.5" />
              <span>
                <strong className="text-[var(--ink-primary)] me-1">
                  {t('page.howto.t4Label')}
                </strong>
                {t('page.howto.t4Desc')}
              </span>
            </div>
          </div>
        </section>

        {/* Contextual Tools, Guides & Directory Connections */}
        <section className="p-5 rounded-xl bg-[var(--surface-elevated)] border border-[var(--border-subtle)] shadow-[var(--shadow-card)] my-6">
          <h2 className="text-sm sm:text-base font-bold text-[var(--ink-primary)] mb-3.5">
            {extra.relatedHeading}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {relatedItems.map((item) => (
              <Link
                key={item.href}
                href={localizeHref(item.href)}
                className="group min-h-[54px] p-3.5 rounded-xl bg-[var(--surface-canvas)] hover:bg-[var(--pastel-blue)] border border-[var(--border-subtle)] hover:border-[var(--accent-cyan)] flex items-center justify-between gap-2.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
              >
                <div className="min-w-0">
                  <div className="text-xs font-bold text-[var(--ink-primary)] group-hover:text-[var(--accent-cyan-text)] truncate">
                    {item.label}
                  </div>
                  <div className="text-[11px] text-[var(--ink-muted)] mt-0.5 line-clamp-1">
                    {item.description}
                  </div>
                </div>
                <ChevronRight className="w-3.5 h-3.5 text-[var(--ink-muted)] group-hover:text-[var(--accent-cyan-text)] shrink-0 rtl:rotate-180" />
              </Link>
            ))}
          </div>
        </section>

        {/* CTA */}
        <div className="p-6 sm:p-7 rounded-xl bg-[var(--accent-dark)] text-[var(--accent-contrast)] text-center flex flex-col items-center gap-3 my-6 border border-[var(--accent-dark)]">
          <h2 className="text-lg sm:text-xl font-bold">
            {t('page.howto.ctaTitle')}
          </h2>
          <p className="text-xs sm:text-sm text-[var(--accent-contrast)]/85 max-w-lg">
            {t('page.howto.ctaSubtitle')}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <Link
              href={localizeHref('/')}
              className="h-9 px-5 rounded-lg bg-[var(--accent-primary)] hover:bg-[var(--accent-primary-hover)] text-[var(--accent-contrast)] font-bold text-xs inline-flex items-center justify-center transition-all"
            >
              {t('page.howto.ctaPrimary')}
            </Link>
            <Link
              href={localizeHref('/categories')}
              className="h-9 px-5 rounded-lg bg-white/10 hover:bg-white/20 text-[var(--accent-contrast)] font-bold text-xs inline-flex items-center justify-center transition-all border border-white/20"
            >
              {t('nav.categories')}
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}