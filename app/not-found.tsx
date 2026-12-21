'use client';

import Link from 'next/link';
import { ArrowRight, LayoutGrid, Search, Users } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { useI18n } from '@/lib/i18n/context';
import type { LanguageCode } from '@/lib/i18n/types';

interface NotFoundCopy {
  badge: string;
  title: string;
  description: string;
  homeCta: string;
  searchHint: string;
}

const NOT_FOUND_COPY: Record<LanguageCode, NotFoundCopy> = {
  en: {
    badge: '404 • Page Not Found',
    title: 'This page could not be found',
    description:
      'The link may be outdated, misspelled, or moved. Use the links below to inspect a public TikTok profile, browse top creators, or explore content categories.',
    homeCta: 'Go to Profile Viewer',
    searchHint: 'Or explore popular sections below:',
  },
  ar: {
    badge: '404 • الصفحة غير موجودة',
    title: 'تعذر العثور على هذه الصفحة',
    description:
      'قد يكون الرابط قديماً أو به خطأ إملائي أو تم نقله. استخدم الروابط أدناه لفحص ملف تيك توك عام أو تصفح أشهر المبدعين والتصنيفات.',
    homeCta: 'العودة إلى العارض الرئيسي',
    searchHint: 'أو استكشف الأقسام الشائعة أدناه:',
  },
  fr: {
    badge: '404 • Page introuvable',
    title: 'Cette page est introuvable',
    description:
      'Le lien est peut-être obsolète, mal saisi ou déplacé. Utilisez les liens ci-dessous pour consulter un profil public ou parcourir les créateurs et catégories.',
    homeCta: 'Retour à l’accueil',
    searchHint: 'Ou explorez ces rubriques :',
  },
  es: {
    badge: '404 • Página no encontrada',
    title: 'No se pudo encontrar esta página',
    description:
      'Es posible que el enlace esté desactualizado o mal escrito. Usa los enlaces inferiores para buscar un perfil público o explorar creadores y categorías.',
    homeCta: 'Ir al Visor de Perfiles',
    searchHint: 'O explora las secciones populares:',
  },
  de: {
    badge: '404 • Seite nicht gefunden',
    title: 'Diese Seite wurde nicht gefunden',
    description:
      'Der Link ist möglicherweise veraltet, fehlerhaft oder verschoben. Öffne über die Links unten ein öffentliches Profil, Top-Creator oder Kategorien.',
    homeCta: 'Zum Profil-Viewer',
    searchHint: 'Oder entdecke diese Bereiche:',
  },
  ru: {
    badge: '404 • Страница не найдена',
    title: 'Не удалось найти эту страницу',
    description:
      'Возможно, ссылка устарела или содержит опечатку. Перейдите на главную страницу для поиска профиля, в каталог авторов или к категориям.',
    homeCta: 'На главную страницу',
    searchHint: 'Или выберите нужный раздел:',
  },
  zh: {
    badge: '404 • 页面未找到',
    title: '无法找到该页面',
    description:
      '链接可能已失效、拼写有误或已移动。您可以通过下方链接返回主页查看公开主页、浏览热门创作者或分类目录。',
    homeCta: '返回主页查看器',
    searchHint: '或浏览以下常用栏目：',
  },
  pt: {
    badge: '404 • Página não encontrada',
    title: 'Não foi possível encontrar esta página',
    description:
      'O link pode estar desatualizado ou digitado incorretamente. Use os atalhos abaixo para abrir o visualizador de perfis, criadores ou categorias.',
    homeCta: 'Ir para o Visualizador',
    searchHint: 'Ou explore estas seções:',
  },
  he: {
    badge: '404 • הדף לא נמצא',
    title: 'לא ניתן למצוא דף זה',
    description:
      'ייתכן שהקישור ישן, שגוי או הועבר. השתמש בקישורים למטה כדי לחפש פרופיל ציבורי, לגלוש ליוצרים מובילים או לעבור לקטגוריות.',
    homeCta: 'חזרה לדף הבית',
    searchHint: 'או עבור לאזורים הבאים:',
  },
  hi: {
    badge: '404 • पृष्ठ नहीं मिला',
    title: 'यह पृष्ठ नहीं मिल सका',
    description:
      'हो सकता है लिंक पुराना हो, गलत टाइप हुआ हो या हटाया गया हो। पब्लिक प्रोफाइल देखने, टॉप क्रिएटर्स या श्रेणियां खोजने के लिए नीचे दिए गए लिंक उपयोग करें।',
    homeCta: 'प्रोफाइल व्यूअर पर जाएं',
    searchHint: 'या इन लोकप्रिय अनुभागों को देखें:',
  },
};

export default function NotFound() {
  const { lang, t, localizeHref } = useI18n();
  const copy = NOT_FOUND_COPY[lang] || NOT_FOUND_COPY.en;

  return (
    <div className="min-h-screen flex flex-col bg-[var(--surface-canvas)] text-[var(--ink-primary)]">
      <Navbar />

      <main className="flex-1 w-full flex flex-col">
        <section className="w-full hero-studio-backdrop hero-header-uniform border-b border-[var(--border-subtle)]">
          <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 flex flex-col items-center text-center">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-[var(--surface-elevated)] border border-[var(--border-subtle)] text-xs font-mono font-bold text-[var(--accent-primary-text)] shadow-xs mb-4">
              {copy.badge}
            </span>

            <h1 className="text-[length:var(--h1-size)] font-bold text-[var(--ink-primary)] tracking-tight leading-[1.2] max-w-2xl">
              {copy.title}
            </h1>

            <p className="text-sm sm:text-base text-[var(--ink-secondary)] mt-3 leading-relaxed max-w-xl">
              {copy.description}
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Link
                href={localizeHref('/')}
                className="min-h-[44px] px-5 rounded-xl bg-[var(--accent-primary)] hover:bg-[var(--accent-primary-hover)] text-[var(--accent-contrast)] font-semibold text-xs sm:text-sm inline-flex items-center justify-center gap-2 transition-colors shadow-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)]"
              >
                <Search className="w-4 h-4" />
                <span>{copy.homeCta}</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" />
              </Link>
            </div>
          </div>
        </section>

        <section className="max-w-4xl w-full mx-auto px-4 sm:px-6 py-10">
          <p className="text-xs font-bold uppercase tracking-wider text-[var(--ink-muted)] text-center mb-4">
            {copy.searchHint}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Link
              href={localizeHref('/creators')}
              className="p-5 rounded-xl bg-[var(--surface-elevated)] hover:bg-[var(--pastel-blue)] border border-[var(--border-subtle)] hover:border-[var(--accent-cyan)] shadow-[var(--shadow-card)] transition-colors flex items-center gap-3.5 group"
            >
              <div className="w-10 h-10 rounded-lg bg-[var(--pastel-blue)] border border-[var(--pastel-blue-border)] text-[var(--accent-cyan-text)] flex items-center justify-center shrink-0">
                <Users className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <div className="text-sm font-bold text-[var(--ink-primary)] group-hover:text-[var(--accent-cyan-text)] truncate">
                  {t('nav.creators')}
                </div>
                <div className="text-xs text-[var(--ink-muted)] truncate">
                  {t('footer.topCreators')}
                </div>
              </div>
            </Link>

            <Link
              href={localizeHref('/categories')}
              className="p-5 rounded-xl bg-[var(--surface-elevated)] hover:bg-[var(--pastel-blue)] border border-[var(--border-subtle)] hover:border-[var(--accent-cyan)] shadow-[var(--shadow-card)] transition-colors flex items-center gap-3.5 group"
            >
              <div className="w-10 h-10 rounded-lg bg-[var(--accent-soft)] border border-[var(--pastel-pink-border)] text-[var(--accent-primary-text)] flex items-center justify-center shrink-0">
                <LayoutGrid className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <div className="text-sm font-bold text-[var(--ink-primary)] group-hover:text-[var(--accent-cyan-text)] truncate">
                  {t('nav.categories')}
                </div>
                <div className="text-xs text-[var(--ink-muted)] truncate">
                  {t('niches.allCategories')}
                </div>
              </div>
            </Link>

            <Link
              href={localizeHref('/tiktok-video-downloader')}
              className="p-5 rounded-xl bg-[var(--surface-elevated)] hover:bg-[var(--pastel-blue)] border border-[var(--border-subtle)] hover:border-[var(--accent-cyan)] shadow-[var(--shadow-card)] transition-colors flex items-center gap-3.5 group"
            >
              <div className="w-10 h-10 rounded-lg bg-[var(--surface-canvas)] border border-[var(--border-strong)] text-[var(--ink-primary)] flex items-center justify-center shrink-0">
                <Search className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <div className="text-sm font-bold text-[var(--ink-primary)] group-hover:text-[var(--accent-cyan-text)] truncate">
                  {t('nav.tool.video.label')}
                </div>
                <div className="text-xs text-[var(--ink-muted)] truncate">
                  {t('nav.tool.video.desc')}
                </div>
              </div>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}